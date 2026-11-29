import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import net from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const enabled = process.env.LAVISH_AXI_BROWSER_E2E === "1";

function run(command, args, env) {
  const result = spawnSync(command, args, {
    cwd: root,
    env: { ...process.env, ...env },
    encoding: "utf8",
    timeout: 45_000,
  });
  if (result.error) throw result.error;
  assert.equal(result.status, 0, `${command}: ${result.stdout}\n${result.stderr}`);
  return result.stdout;
}

async function freePort() {
  const server = net.createServer();
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen({ port: 0, host: "127.0.0.1" }, () => resolve(undefined));
  });
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("no port");
  await new Promise((resolve) => server.close(resolve));
  return address.port;
}

const ARTIFACT_HTML = `<!doctype html><html><body><p id="theme">Theme loading</p><p id="direct"></p><button id="toggle">Switch theme</button><script>
document.addEventListener("DOMContentLoaded", async () => {
  try { window.localStorage.getItem("theme"); document.getElementById("direct").textContent = "Direct storage open"; }
  catch { document.getElementById("direct").textContent = "Direct storage blocked"; }
  const store = window.lavish?.storage ?? localStorage;
  const show = (theme) => { document.getElementById("theme").textContent = "Theme " + theme; };
  show((await store.getItem("theme")) || "system");
  document.getElementById("toggle").addEventListener("click", async () => {
    const next = (await store.getItem("theme")) === "light" ? "dark" : "light";
    await store.setItem("theme", next);
    show(next);
  });
});
</script></body></html>`;

test(
  "a theme saved through lavish.storage survives a reload while the frame stays sandboxed",
  { skip: !enabled, timeout: 180_000 },
  async () => {
    const temp = await mkdtemp(path.join(tmpdir(), "lavish-storage-"));
    const port = await freePort();
    const env = {
      LAVISH_AXI_PORT: String(port),
      LAVISH_AXI_STATE_DIR: path.join(temp, "state"),
      LAVISH_AXI_NO_OPEN: "1",
      LAVISH_AXI_TELEMETRY: "0",
      LAVISH_AXI_HOST: "127.0.0.1",
      LAVISH_AXI_LINK_HOST: "127.0.0.1",
    };
    const browserEnv = {
      CHROME_DEVTOOLS_AXI_SESSION: `lavish-storage-${process.pid}`,
      CHROME_DEVTOOLS_AXI_USER_DATA_DIR: path.join(temp, "chrome"),
    };
    const browser = (...args) => run("chrome-devtools-axi", args, browserEnv);
    function uidOf(snapshot, pattern) {
      const line = snapshot.split("\n").find((entry) => pattern.test(entry));
      assert.ok(line, `${pattern} missing from snapshot:\n${snapshot}`);
      return line.trim().split(/\s+/)[0].replace(/^uid=/, "");
    }
    try {
      const artifact = path.join(temp, "theme.html");
      await writeFile(artifact, ARTIFACT_HTML);
      const output = run(process.execPath, ["bin/lavish-axi.js", artifact, "--no-open"], env);
      const url = output.match(/url:\s*"([^"]+)"/)?.[1];
      assert.ok(url, output);
      browser("open", url);
      browser("wait", "Theme system");
      assert.match(browser("snapshot"), /Direct storage blocked/);
      browser("click", `@${uidOf(browser("snapshot"), /button "Switch theme"/)}`);
      browser("wait", "Theme light");
      browser("open", url);
      browser("wait", "Theme light");
      const reloaded = browser("snapshot");
      assert.match(reloaded, /Theme light/);
      assert.match(reloaded, /Direct storage blocked/);
    } finally {
      run(process.execPath, ["bin/lavish-axi.js", "stop", "--port", String(port)], env);
      browser("stop");
      await rm(temp, { recursive: true, force: true, maxRetries: 10 });
    }
  },
);
