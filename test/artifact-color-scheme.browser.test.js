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

test(
  "artifact follows the system scheme while the Lavish chrome stays dark",
  { skip: !enabled, timeout: 180_000 },
  async () => {
    const temp = await mkdtemp(path.join(tmpdir(), "lavish-scheme-"));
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
      CHROME_DEVTOOLS_AXI_SESSION: `lavish-scheme-${process.pid}`,
      CHROME_DEVTOOLS_AXI_USER_DATA_DIR: path.join(temp, "chrome"),
    };
    const browser = (...args) => run("chrome-devtools-axi", args, browserEnv);
    try {
      const artifact = path.join(temp, "scheme.html");
      await writeFile(
        artifact,
        `<!doctype html><html><body style="background:white;color:black"><p id="scheme"></p><script>
      const query = matchMedia('(prefers-color-scheme: dark)');
      function update() { document.getElementById('scheme').textContent = query.matches ? 'Artifact dark' : 'Artifact light'; }
      query.addEventListener('change', update); update();
    </script></body></html>`,
      );
      const output = run(process.execPath, ["bin/lavish-axi.js", artifact, "--no-open"], env);
      const url = output.match(/url:\s*"([^"]+)"/)?.[1];
      assert.ok(url, output);
      browser("open", url);
      browser("wait", "1000");
      // Force the chrome to the opposite of the actual browser preference. This exercises
      // iframe inheritance without DevTools emulation overriding the child media query.
      const system = browser(
        "eval",
        `(() => { const dark = matchMedia("(prefers-color-scheme: dark)").matches; document.body.style.colorScheme = dark ? "light" : "dark"; return dark ? "dark" : "light"; })()`,
      );
      const encoded = system.match(/result:\s*("(?:[^"\\]|\\.)*")/)?.[1];
      assert.ok(encoded, system);
      const scheme = JSON.parse(JSON.parse(encoded));
      assert.ok(["light", "dark"].includes(scheme));
      browser("wait", "1000");
      assert.match(browser("snapshot"), scheme === "dark" ? /Artifact dark/ : /Artifact light/);
      browser("eval", 'document.body.style.colorScheme = "dark"');
      assert.match(browser("eval", "getComputedStyle(document.body).colorScheme"), /dark/);
      browser("wait", "1000");
      assert.match(browser("snapshot"), scheme === "dark" ? /Artifact dark/ : /Artifact light/);
    } finally {
      run(process.execPath, ["bin/lavish-axi.js", "stop", "--port", String(port)], env);
      browser("stop");
      await rm(temp, { recursive: true, force: true, maxRetries: 10 });
    }
  },
);
