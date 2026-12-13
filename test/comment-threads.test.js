import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

process.env.LAVISH_AXI_HOST = "127.0.0.1";
process.env.LAVISH_AXI_LINK_HOST = "127.0.0.1";

import { createPollOutput, VERSION } from "../src/cli.js";
import { serve } from "../src/server.js";
import { SessionStore } from "../src/session-store.js";

const CLI = fileURLToPath(new URL("../bin/lavish-axi.js", import.meta.url));
const THREAD = "thread-a";

function comment(prompt, thread = THREAD, extra = {}) {
  return { uid: "1", prompt, selector: "h1", tag: "h1", text: "Plan", comment_thread: thread, ...extra };
}

function change(prompt) {
  return { uid: "2", prompt, selector: "p", tag: "p", text: "Body" };
}

async function withStore(fn) {
  const dir = await mkdtemp(path.join(os.tmpdir(), "lavish-comments-"));
  try {
    const artifact = path.join(dir, "artifact.html");
    await writeFile(artifact, "<h1>Plan</h1><p>Body</p>");
    const store = new SessionStore(path.join(dir, "state.json"));
    const { key } = await store.upsertSession(artifact, "http://localhost/session/test");
    await fn({ store, key, chat: async () => (await store.findByKey(key)).chat });
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

test("a comment reaches the agent with its thread id, and a follow-up keeps the thread's anchor", async () => {
  await withStore(async ({ store, key, chat }) => {
    await store.queuePrompts(key, { prompts: [comment("Why this order?")] });
    const taken = /** @type {any} */ (await store.takeFeedback(key));
    assert.equal(taken.prompts[0].comment_thread, THREAD);

    await store.queuePrompts(key, { prompts: [comment("And the cost?", THREAD, { tag: "text", text: "cut sh…" })] });
    const [first, followUp] = await chat();
    assert.equal(first.anchor.label, "<h1>");
    assert.deepEqual(followUp.anchor, first.anchor);
  });
});

test("a malformed thread id is dropped instead of stored", async () => {
  await withStore(async ({ store, key, chat }) => {
    await store.queuePrompts(key, { prompts: [comment("Hi", "<img src=x>")] });
    assert.equal("comment_thread" in (await chat())[0], false);
  });
});

test("a reply in a thread answers that thread alone", async () => {
  await withStore(async ({ store, key, chat }) => {
    await store.queuePrompts(key, { prompts: [comment("Why?"), comment("How?", "thread-b"), change("Shorten this")] });
    await store.takeFeedback(key);
    await store.addAgentReply(key, "Because.", { thread: THREAD });

    const [a, b, edit, reply] = await chat();
    assert.ok(a.done_at);
    assert.equal(b.done_at, undefined);
    assert.equal(edit.done_at, undefined);
    assert.equal(reply.comment_thread, THREAD);
  });
});

test("an ordinary reply to a mixed delivery leaves its comments unanswered", async () => {
  await withStore(async ({ store, key, chat }) => {
    await store.queuePrompts(key, { prompts: [comment("Why?"), change("Shorten this")] });
    await store.takeFeedback(key);
    await store.addAgentReply(key, "Shortened it.");

    const [question, edit, reply] = await chat();
    assert.equal(question.done_at, undefined);
    assert.ok(edit.done_at);
    assert.equal("comment_thread" in reply, false);
  });
});

test("a reply that names no thread is an ordinary reply, even when one thread is the whole delivery", async () => {
  await withStore(async ({ store, key, chat }) => {
    await store.queuePrompts(key, { prompts: [comment("Why?")] });
    await store.takeFeedback(key);
    await store.addAgentReply(key, "Status update.");

    const [question, reply] = await chat();
    assert.equal("comment_thread" in reply, false);
    assert.equal(question.done_at, undefined);

    await store.addAgentReply(key, "Because.", { thread: THREAD });
    const [answered, , threaded] = await chat();
    assert.ok(answered.done_at);
    assert.equal(threaded.comment_thread, THREAD);
  });
});

test("an artifact edit is evidence of work on change requests, never on comments", async () => {
  await withStore(async ({ store, key, chat }) => {
    await store.queuePrompts(key, { prompts: [comment("Why?"), change("Shorten this")] });
    await store.takeFeedback(key);
    await store.markWorking(key);
    const [question, edit] = await chat();
    assert.equal(question.working_at, undefined);
    assert.ok(edit.working_at);
  });
});

test("a comment does not erase the snapshot of feedback still waiting for a poll", async () => {
  await withStore(async ({ store, key }) => {
    await store.queuePrompts(key, { prompts: [change("Shorten this")], domSnapshot: "uid=1 body" });
    await store.queuePrompts(key, { prompts: [comment("Why?")], domSnapshot: "" });
    const taken = /** @type {any} */ (await store.takeFeedback(key));
    assert.equal(taken.dom_snapshot, "uid=1 body");

    // The same holds when a closed poll puts its batch back after a comment arrived.
    await store.queuePrompts(key, { prompts: [comment("How?")], domSnapshot: "" });
    const restored = await store.queuePrompts(key, taken, { restore: true });
    assert.equal(restored.dom_snapshot, "uid=1 body");
    assert.deepEqual(
      restored.prompts.map((prompt) => prompt.comment_thread),
      [undefined, THREAD, THREAD],
    );
  });
});

test("poll output tells the agent to answer comments without editing the artifact", () => {
  const file = "/tmp/report.html";
  const nextStep = (prompts) =>
    createPollOutput({ file, response: { status: "feedback", dom_snapshot: "", prompts } }).next_step;

  const one = nextStep([comment("Why?")]);
  assert.match(one, /not a change request: answer it, and do not edit the artifact for it/);
  assert.match(one, /lavish-axi poll \/tmp\/report\.html --thread thread-a --agent-reply "<answer>"/);
  assert.doesNotMatch(one, /Apply the requested changes/);

  const two = nextStep([comment("Why?"), comment("How?", "thread-b")]);
  assert.match(two, /lavish-axi reply \/tmp\/report\.html --thread <comment_thread> --agent-reply/);
  assert.doesNotMatch(two, /Apply the requested changes/);

  const mixed = nextStep([comment("Why?"), change("Shorten this")]);
  assert.match(mixed, /Apply the requested changes/);
  assert.match(mixed, /do not edit the artifact for it/);
  assert.match(mixed, /lavish-axi reply \/tmp\/report\.html --thread <comment_thread>/);

  assert.doesNotMatch(nextStep([change("Shorten this")]), /comment_thread/);
});

test("a comment in the last delivery before a session end is answered in the agent conversation", () => {
  const file = "/tmp/report.html";
  for (const endedBy of ["user", "agent"]) {
    const nextStep = (prompts) =>
      createPollOutput({
        file,
        response: { status: "feedback", dom_snapshot: "", prompts, session_ended: true, ended_by: endedBy },
      }).next_step;

    for (const prompts of [[comment("Why?")], [comment("Why?"), change("Shorten this")]]) {
      const step = nextStep(prompts);
      assert.match(step, /not a change request: do not edit the artifact for it/);
      assert.match(step, /answer it directly in this conversation/);
      assert.doesNotMatch(step, /waiting in that thread/);
      assert.doesNotMatch(step, /--thread/);
      assert.match(step, /Stop polling \/tmp\/report\.html/);
    }

    assert.doesNotMatch(nextStep([change("Shorten this")]), /comment_thread/);
  }
});

/**
 * @param {string[]} args
 * @param {NodeJS.ProcessEnv} env
 * @returns {Promise<{ status: number, output: string }>}
 */
function runCli(args, env) {
  const child = spawn(process.execPath, [CLI, ...args], { env, stdio: ["ignore", "pipe", "pipe"] });
  let output = "";
  child.stdout.on("data", (chunk) => (output += chunk));
  child.stderr.on("data", (chunk) => (output += chunk));
  return new Promise((resolve) => child.on("close", (status) => resolve({ status: Number(status), output })));
}

test("a listening agent gets a comment at once and answers it in its thread", async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), "lavish-comments-e2e-"));
  const artifact = path.join(dir, "artifact.html");
  await writeFile(artifact, "<!doctype html><h1>Plan</h1>");
  const server = await serve({ port: 0, stateFile: path.join(dir, "state.json"), version: VERSION });
  const base = `http://127.0.0.1:${server.port}`;
  const env = {
    ...process.env,
    LAVISH_AXI_STATE_DIR: dir,
    LAVISH_AXI_PORT: String(server.port),
    LAVISH_AXI_TELEMETRY: "0",
    LAVISH_AXI_NO_OPEN: "1",
  };
  const post = (url, body) =>
    fetch(`${base}${url}`, {
      method: "POST",
      headers: { "content-type": "application/json", origin: base },
      body: JSON.stringify(body),
    }).then((response) => /** @type {Promise<any>} */ (response.json()));
  try {
    const { key } = await post("/api/sessions", { file: artifact });
    const polling = fetch(`${base}/api/poll?file=${encodeURIComponent(artifact)}&timeoutMs=5000`);
    await new Promise((resolve) => setTimeout(resolve, 100));
    await post(`/api/${key}/prompts`, { prompts: [comment("Why?"), change("Shorten this")] });
    const delivered = /** @type {any} */ (await (await polling).json());
    assert.equal(delivered.prompts[0].comment_thread, THREAD);

    const unknown = await runCli(["reply", artifact, "--thread", "nope", "--agent-reply", "Hi"], env);
    assert.equal(unknown.status, 1, unknown.output);
    assert.match(unknown.output, /No comment thread with that id/);

    const unknownPoll = await runCli(["poll", artifact, "--thread", "nope", "--agent-reply", "Hi"], env);
    assert.equal(unknownPoll.status, 1, unknownPoll.output);
    assert.match(unknownPoll.output, /No comment thread with that id/);

    const silent = await runCli(["poll", artifact, "--thread", THREAD], env);
    assert.notEqual(silent.status, 0);
    assert.match(silent.output, /--thread needs an agent reply/);

    const answered = await runCli(["reply", artifact, "--thread", THREAD, "--agent-reply", "Because."], env);
    assert.equal(answered.status, 0, answered.output);
    assert.match(answered.output, /comment_thread: thread-a/);

    const { chat } = await post(`/api/${key}/prompts`, { prompts: [] });
    assert.deepEqual(
      chat.filter((entry) => entry.role === "agent").map((entry) => [entry.text, entry.comment_thread]),
      [["Because.", THREAD]],
      "neither refused reply was posted",
    );
  } finally {
    await server.close();
    await rm(dir, { recursive: true, force: true });
  }
});
