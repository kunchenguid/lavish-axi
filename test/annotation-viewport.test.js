import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import net from "node:net";
import path from "node:path";
import test from "node:test";
import WebSocket from "ws";

const runBrowserE2e = process.env.LAVISH_AXI_BROWSER_E2E === "1";

function run(command, args, env) {
  const result = spawnSync(command, args, {
    env: { ...process.env, ...env },
    encoding: "utf8",
    timeout: 45_000,
  });
  if (result.error) throw result.error;
  assert.equal(result.status, 0, `${command} ${args[0]}\n${result.stdout}\n${result.stderr}`);
  return result.stdout;
}

async function freePort() {
  const server = net.createServer();
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => resolve(undefined));
  });
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("failed to allocate a TCP port");
  await new Promise((resolve) => server.close(() => resolve(undefined)));
  return address.port;
}

const artifactHtml = `<!doctype html>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Inline annotation fixture</title>
<style>body{margin:0}p{margin:0;padding:16px;line-height:24px}#last{padding-bottom:0}</style>
<p id="first">Annotate this paragraph.</p>
<p id="other">Annotate another paragraph.</p>
${"<p>Another paragraph in the review.</p>".repeat(40)}
<p id="last">Final visible line.</p>
<script>
  let editor;
  let viewportKeys;
  const first = document.getElementById("first");
  const last = document.getElementById("last");
  const box = (el) => el.getBoundingClientRect().toJSON();
  function inspect(el, root) {
    const rect = box(el);
    return {
      ...rect,
      hit: el.contains(root.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2))
    };
  }
  window.addEventListener("message", (event) => {
    if (event.source !== parent) return;
    if (event.data?.type === "lavish:annotationViewport") viewportKeys = Object.keys(event.data).sort();
    const action = event.data?.fixtureAction;
    if (!action) return;
    if (action === "touch" || action === "mouse" || action === "hybridTouch") {
      const target = action === "touch" ? first : document.getElementById("other");
      const pointerType = action === "mouse" ? "mouse" : "touch";
      target.dispatchEvent(new PointerEvent("pointerdown", {pointerType, isPrimary: true, bubbles: true}));
      target.click();
    }
    const root = document.querySelector("[data-lavish-ui=annotation-root]")?.shadowRoot;
    const field = root?.querySelector("textarea");
    if (action === "select") {
      editor = field;
      field.focus();
      field.setSelectionRange(5, 9);
    }
    if (action === "resumeTouch") {
      field.dispatchEvent(new PointerEvent("pointerdown", {pointerType: "touch", isPrimary: true, bubbles: true}));
    }
    if (action === "attach") {
      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(new File(["not an image"], "broken.png", {type: "image/png"}));
      field.parentElement.dispatchEvent(new DragEvent("drop", {bubbles: true, cancelable: true, dataTransfer}));
    }
    if (action === "short" || action === "long") {
      const short = action === "short";
      for (const paragraph of document.querySelectorAll("p:not([id])")) paragraph.hidden = short;
      last.style.marginTop = short ? "74px" : "";
      last.style.marginBottom = short ? "12px" : "";
    }
    if (action === "scrollUnanchored") document.documentElement.style.overflowAnchor = "none";
    if (action === "scroll" || action === "scrollUnanchored") {
      window.scrollTo(0, document.documentElement.scrollHeight);
    }
    if (action === "top") window.scrollTo(0, 0);
    if (action === "middle") window.scrollTo(0, 300);
    if (action === "nearEnd") window.scrollBy(0, -75);
    if (action === "shortMiddle") window.scrollTo(0, 48);
    setTimeout(() => {
      const field = root?.querySelector("textarea");
      const button = (label) => [...root.querySelectorAll("button")].find((el) => el.textContent === label);
      const hint = root?.querySelector(".lavish-hint");
      const remove = root?.querySelector(".lavish-attachment-remove");
      const retry = root?.querySelector(".lavish-attachment-retry");
      parent.postMessage({fixtureResult: {
        viewportKeys, scrollY, last: box(last),
        fine: matchMedia("(pointer: fine)").matches,
        card: field ? {
          field: inspect(field, root), cancel: inspect(button("Cancel"), root), queue: inspect(button("Queue"), root),
          remove: remove ? inspect(remove, root) : null, retry: retry ? inspect(retry, root) : null,
          bounds: box(field.parentElement), scrollTop: field.parentElement.scrollTop,
          text: field.value, sameEditor: editor === field,
          selection: [field.selectionStart, field.selectionEnd], focused: root.activeElement === field,
          described: field.getAttribute("aria-describedby") === hint.id,
          visibleHint: hint.getClientRects().length > 0 && hint.textContent.includes("Enter to queue")
        } : null,
      }}, "*");
    }, 40);
  });
</script>`;

test(
  "touch annotations follow the visible review while the mouse card follows its anchor",
  { skip: !runBrowserE2e, timeout: 240_000 },
  async () => {
    const port = await freePort();
    const temp = await mkdtemp(path.join(process.cwd(), ".annotation-viewport-"));
    const lavishEnv = {
      LAVISH_AXI_PORT: String(port),
      LAVISH_AXI_STATE_DIR: path.join(temp, "state"),
      LAVISH_AXI_NO_OPEN: "1",
      LAVISH_AXI_TELEMETRY: "0",
      LAVISH_AXI_HOST: "127.0.0.1",
      LAVISH_AXI_LINK_HOST: "127.0.0.1",
    };
    const chromeEnv = {
      CHROME_DEVTOOLS_AXI_SESSION: `lavish-annotation-viewport-${process.pid}`,
      CHROME_DEVTOOLS_AXI_USER_DATA_DIR: path.join(temp, "chrome"),
      CHROME_DEVTOOLS_AXI_AUTO_CONNECT: "0",
      CHROME_DEVTOOLS_AXI_CHROME_ARGS: "--remote-debugging-port=0",
    };
    const browser = (...args) => run("chrome-devtools-axi", args, chromeEnv);
    function clickButton(label) {
      const snapshot = browser("snapshot");
      const button = snapshot.split("\n").find((line) => line.includes(`button "${label}"`));
      assert.ok(button, snapshot);
      browser("click", "@" + button.trim().split(/\s+/)[0].replace(/^uid=/, ""));
    }

    function evaluate(expression) {
      const output = browser("eval", expression);
      const raw = output.match(/result:\s*("(?:[^"\\]|\\.)*")/s)?.[1];
      assert.ok(raw, output);
      let value = JSON.parse(raw);
      while (typeof value === "string") value = JSON.parse(value);
      return value;
    }

    function measure(action, viewport = null, toggle = null) {
      return evaluate(`async () => {
        const frame = document.getElementById("artifact");
        const panel = document.getElementById("panel");
        const viewport = ${JSON.stringify(viewport)};
        if (viewport) {
          for (const [key, value] of Object.entries(viewport)) {
            Object.defineProperty(visualViewport, key, {configurable: true, value});
          }
          const moved = Object.keys(viewport).every(key => key === "offsetTop" || key === "offsetLeft");
          visualViewport.dispatchEvent(new Event(moved ? "scroll" : "resize"));
        }
        const toggle = ${JSON.stringify(toggle)};
        if (toggle) document.getElementById(toggle).click();
        const result = await new Promise((resolve, reject) => {
          const timeout = setTimeout(() => reject(new Error("Missing artifact fixture result")), 3000);
          window.addEventListener("message", function receive(event) {
            if (event.source !== frame.contentWindow || !event.data?.fixtureResult) return;
            window.removeEventListener("message", receive);
            clearTimeout(timeout);
            resolve(event.data.fixtureResult);
          });
          frame.contentWindow.postMessage({fixtureAction: ${JSON.stringify(action)}}, "*");
        });
        const rect = frame.getBoundingClientRect();
        const dock = matchMedia("(max-width: 860px)").matches ? panel.getBoundingClientRect().top : rect.bottom;
        for (const control of Object.values(result.card ?? {}).filter((value) => value?.hit !== undefined)) {
          control.frameHit = document.elementFromPoint(rect.left + control.x + control.width / 2,
            rect.top + control.y + control.height / 2) === frame;
        }
        return JSON.stringify({...result, frame: rect.toJSON(), dock});
      }`);
    }

    function assertControls(result, { offsetLeft = 0, offsetTop = 0, width, height }) {
      const { card, frame, dock } = result;
      assert.ok(card);
      for (const key of ["field", "cancel", "queue"]) {
        const control = card[key];
        assert.ok(control.hit && control.frameHit, `${key} is reachable: ${JSON.stringify(control)}`);
        assert.ok(control.left + frame.left >= offsetLeft);
        assert.ok(control.right + frame.left <= offsetLeft + width);
        assert.ok(control.top + frame.top >= offsetTop);
        assert.ok(control.bottom + frame.top <= Math.min(offsetTop + height, dock));
        assert.ok(control.width >= 44 && control.height >= 44, `${key} keeps a 44px touch target`);
      }
    }

    function assertDraft({ card }, text = "Keep this draft") {
      assert.equal(card.sameEditor, true);
      assert.equal(card.focused, true);
      assert.equal(card.text, text);
      assert.deepEqual(card.selection, [5, 9]);
    }

    let debuggerUrl;
    async function gesture(method, params) {
      const socket = new WebSocket(debuggerUrl);
      try {
        await once(socket, "open");
        const reply = once(socket, "message");
        socket.send(JSON.stringify({ id: 1, method, params: { ...params, gestureSourceType: "touch" } }));
        const [message] = await reply;
        assert.equal(JSON.parse(message.toString()).error, undefined);
      } finally {
        socket.close();
      }
    }

    async function swipeCard({ card, frame }, yDistance) {
      const { left, top, width, height } = card.bounds;
      await gesture("Input.synthesizeScrollGesture", {
        x: frame.left + left + width / 2,
        y: frame.top + top + height * (yDistance > 0 ? 0.25 : 0.75),
        yDistance,
      });
      return measure("read");
    }

    async function tapControl({ frame }, control) {
      assert.ok(control.hit && control.frameHit, `the touch target is visible: ${JSON.stringify(control)}`);
      await gesture("Input.synthesizeTapGesture", {
        x: frame.left + control.x + control.width / 2,
        y: frame.top + control.y + control.height / 2,
      });
    }

    try {
      const artifact = path.join(temp, "review.html");
      await writeFile(artifact, artifactHtml);
      const output = run(process.execPath, ["bin/lavish-axi.js", artifact, "--no-open", "--no-gate"], lavishEnv);
      const url = output.match(/url:\s*"([^"]+)"/)?.[1];
      assert.ok(url, output);
      browser("open", "about:blank");
      browser("emulate", "--viewport", "386x608x1,mobile,touch");
      browser("open", url);
      browser("wait", "Annotate this paragraph.");
      const [debugPort] = (
        await readFile(path.join(chromeEnv.CHROME_DEVTOOLS_AXI_USER_DATA_DIR, "DevToolsActivePort"), "utf8")
      ).split("\n");
      const targets = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
      debuggerUrl = targets.find((target) => target.url === url)?.webSocketDebuggerUrl;
      assert.ok(debuggerUrl, "the isolated review tab has a DevTools endpoint");
      evaluate(`() => {
        const style = document.createElement("style");
        style.textContent = ".panel, .panel-scrim {transition: none !important}";
        document.head.appendChild(style);
        return JSON.stringify(true);
      }`);

      const phone = { width: 386, height: 233, offsetLeft: 0, offsetTop: 0, scale: 1 };
      let result = measure("touch", phone);
      assert.equal(result.dock - result.frame.top, 117);
      assert.deepEqual(result.viewportKeys, ["height", "left", "top", "type", "width"]);
      assertControls(result, phone);
      assert.equal(result.card.described, true);
      assert.equal(result.card.visibleHint, false);
      clickButton("Cancel");
      assert.equal(measure("read").card, null);
      measure("touch");
      browser("type", "Keep this draft");
      measure("select");

      const zoom = { width: 250, height: 233, offsetLeft: 34, offsetTop: 0, scale: 1.5 };
      result = measure("read", zoom);
      assertControls(result, zoom);
      assertDraft(result);
      const narrowZoom = { ...zoom, width: 180 };
      result = measure("read", narrowZoom);
      assertControls(result, narrowZoom);
      assert.ok(result.card.field.bottom <= result.card.cancel.top, "controls stack when a row is too narrow");
      assertDraft(result);

      const shallowToolbar = { ...zoom, height: 200 };
      measure("attach", shallowToolbar);
      browser("wait", "Retry");
      const beforeQueue = measure("read");
      assert.equal(beforeQueue.card.queue.hit, false);
      result = await swipeCard(beforeQueue, -75);
      assert.ok(result.card.scrollTop > beforeQueue.card.scrollTop);
      await tapControl(result, result.card.queue);
      for (const viewport of [shallowToolbar, narrowZoom]) {
        const scrolled = await swipeCard(measure("read", viewport), -130);
        assert.ok(scrolled.card.remove.bottom <= scrolled.card.bounds.top, "the failed chip has scrolled out of view");
        // A downward swipe brings the failed chip back into the middle of the card.
        result = await swipeCard(
          scrolled,
          scrolled.card.bounds.top +
            scrolled.card.bounds.height / 2 -
            (scrolled.card.remove.y + scrolled.card.remove.height / 2),
        );
        assert.ok(result.card.scrollTop < scrolled.card.scrollTop);
        for (const button of [result.card.remove, result.card.retry]) {
          assert.ok(
            button.hit && button.frameHit,
            `the failed upload can be retried or removed by scrolling: ${JSON.stringify({ viewport, card: result.card, dock: result.dock })}`,
          );
        }
        assert.equal(result.card.sameEditor, true);
        assert.equal(result.card.text, "Keep this draft");
        assert.deepEqual(result.card.selection, [5, 9]);
      }
      await tapControl(result, result.card.remove);
      result = measure("select", narrowZoom);
      assert.equal(result.card.remove, null);
      assertControls(result, narrowZoom);
      assertDraft(result);

      result = measure("read", { ...zoom, width: 0 });
      assert.equal(result.card.queue.hit, false);
      assertDraft(result);
      const panned = { ...zoom, offsetTop: 100, height: 400 };
      result = measure("read", panned, "panelHead");
      assert.equal(result.card.queue.hit, false);
      result = measure("read", null, "panelHead");
      assertControls(result, panned);
      assertDraft(result);
      const tall = { ...zoom, offsetTop: 0, height: 608 };
      result = measure("read", tall);
      assertControls(result, tall);
      assertDraft(result);
      assert.equal(result.card.visibleHint, true);
      assert.equal(result.card.described, false);
      result = measure("read", narrowZoom);
      assertControls(result, narrowZoom);
      await tapControl(result, result.card.queue);
      assert.equal(measure("read").card, null);
      evaluate(`() => {
        const entry = document.querySelector("#queuedLog .bubble-text");
        if (entry?.textContent !== "Keep this draft") throw new Error("The recovered draft was not queued");
        document.querySelector("#queuedLog .queued-remove").click();
        return JSON.stringify(true);
      }`);

      browser("emulate", "--viewport", "871x629x1,mobile,touch");
      result = measure("scroll", { width: 871, height: 547, offsetLeft: 0, offsetTop: 0, scale: 1 });
      if (result.frame.width < 871) result = measure("scroll", null, "sidebarToggle");
      assert.equal(result.frame.width, 871);
      assert.ok(result.last.bottom + result.frame.top <= 547.5, "the last line is above the browser UI");
      const settled = measure("read");
      assert.equal(settled.scrollY, result.scrollY);
      assert.ok(settled.last.bottom + settled.frame.top <= 547.5, "the last line stays visible after scrolling");

      const zoomedFooter = { width: 435.5, height: 273.5, offsetLeft: 0, offsetTop: 355.5, scale: 2 };
      const footer = measure("scroll", zoomedFooter);
      assert.ok(footer.last.bottom + footer.frame.top <= 629, "the last line is visible when panned to the bottom");
      for (const offsetTop of [280, 350, zoomedFooter.offsetTop]) {
        result = measure("read", { offsetTop });
        assert.equal(result.frame.height, footer.frame.height, "panning keeps the frame height stable");
        assert.equal(result.scrollY, footer.scrollY, "panning keeps the document scroll position stable");
      }
      assert.ok(result.last.bottom + result.frame.top <= 629, "the last line is still visible after panning back");
      const wide = { width: 871, height: 198, offsetLeft: 0, offsetTop: 0, scale: 1 };
      for (const action of ["scroll", "scrollUnanchored"]) {
        measure("top", wide);
        const footerAtRest = measure(action);
        assert.ok(footerAtRest.scrollY > 0, "the fixture requires scrolling to reach the last paragraph");
        for (const offsetTop of [0, 150, 0]) {
          result = measure("read", { offsetTop });
          assert.ok(
            result.last.top + result.frame.top >= offsetTop &&
              result.last.bottom + result.frame.top <= offsetTop + wide.height,
            `the last paragraph stays visible after ${action} at offset ${offsetTop}: ${JSON.stringify(result)}`,
          );
        }
        assert.equal(result.scrollY, footerAtRest.scrollY, "returning to offset zero keeps the reader at the bottom");
      }
      const middle = measure("middle");
      assert.equal(middle.scrollY, 300);
      for (const offsetTop of [150, 0]) {
        assert.equal(measure("read", { offsetTop }).scrollY, middle.scrollY, "other readers keep their place");
      }
      const scrolledAway = measure("scroll");
      assert.equal(measure("read", { offsetTop: 150 }).scrollY, scrolledAway.scrollY - 150);
      assert.equal(measure("middle").scrollY, 300);
      assert.equal(measure("read", { offsetTop: 0 }).scrollY, 300, "a deliberate scroll away cancels footer following");
      const longBottom = measure("scroll").scrollY;
      assert.equal(measure("nearEnd").scrollY, longBottom - 75);
      assert.equal(measure("read", { offsetTop: 150 }).scrollY, longBottom - 150);
      assert.equal(
        measure("read", { offsetTop: 0 }).scrollY,
        longBottom - 150,
        "a clamp alone does not pin the footer",
      );

      measure("top", { ...wide, height: 629 });
      measure("short");
      assert.equal(measure("read", wide).scrollY, 0, "opening the keyboard leaves a reader at the top");
      assert.equal(measure("shortMiddle").scrollY, 48);
      assert.equal(measure("read", { offsetTop: 150 }).scrollY, 0, "the short document fits the enlarged frame");
      assert.equal(measure("read", { offsetTop: 0 }).scrollY, 0, "clamping a middle position does not pin the footer");

      const shortFooter = measure("scrollUnanchored");
      assert.equal(shortFooter.frame.height, 142);
      assert.equal(shortFooter.scrollY, 96);
      assert.equal(shortFooter.frame.height - shortFooter.last.bottom, 12);
      result = measure("read", { offsetTop: 150 });
      assert.equal(result.frame.height, 292);
      assert.equal(result.scrollY, 0);
      assert.ok(result.frame.top + result.last.bottom <= 348, "the short footer fits above the shifted keyboard");
      result = measure("read", { offsetTop: 0 });
      assert.equal(result.frame.height, 142);
      assert.equal(
        result.frame.height - result.last.bottom,
        12,
        "the short footer stays visible after the frame shrinks",
      );
      measure("long");
      measure("top");
      result = measure("touch", wide);
      assert.equal(result.frame.height, 142);
      assertControls(result, wide);
      assert.ok(result.card.bounds.width > 440, "the wide toolbar leaves more room for typing");
      browser("type", "Keep this draft");
      measure("select");

      const shiftedWide = { ...wide, offsetTop: 150 };
      result = measure("read", { offsetTop: shiftedWide.offsetTop });
      assert.equal(result.frame.bottom, 348);
      assertControls(result, shiftedWide);
      assertDraft(result);

      const wideZoom = { width: 420, height: 130, offsetLeft: 0, offsetTop: 280, scale: 2 };
      result = measure("read", wideZoom);
      assert.ok(result.frame.bottom >= 410, "the zoomed frame reaches the visible bottom at y=410");
      assertControls(result, wideZoom);
      assertDraft(result);
      assertControls(measure("read", wide), wide);
      clickButton("Queue");
      assert.equal(measure("read").card, null);
      assert.deepEqual(
        evaluate(
          `() => JSON.stringify([...document.querySelectorAll("#queuedLog .bubble-text")].map(el => el.textContent))`,
        ),
        ["Keep this draft"],
      );

      browser("emulate", "--viewport", "871x629x1");
      result = measure("mouse", { ...wide, height: 629 });
      assert.equal(result.fine, true);
      const originalMouseField = result.card.field;
      const desktopFrameHeight = result.frame.height;
      const desktopScrollY = result.scrollY;
      assert.equal(result.card.visibleHint, true);
      assert.equal(result.card.described, false);
      result = measure("read", wide);
      assert.deepEqual(result.card.field, originalMouseField, "mouse placement is independent of touch geometry");
      result = measure("read", { offsetTop: 150 });
      assert.equal(result.frame.height, desktopFrameHeight);
      assert.equal(result.scrollY, desktopScrollY);
      clickButton("Cancel");
      result = measure("hybridTouch", wide);
      assertControls(result, wide);
      assert.equal(result.card.visibleHint, false);
      const restoredDraft = "Recover this draft";
      browser("type", restoredDraft);
      assert.equal(measure("read").card.text, restoredDraft);
      browser("reload");
      browser("wait", "Cancel");
      result = measure("select", { ...wide, height: 629 });
      assert.equal(result.fine, true);
      assert.equal(result.card.visibleHint, true);
      assertDraft(result, restoredDraft);
      result = measure("resumeTouch", wide);
      assertControls(result, wide);
      assertDraft(result, restoredDraft);
    } finally {
      try {
        browser("stop");
      } finally {
        try {
          run(process.execPath, ["bin/lavish-axi.js", "stop", "--port", String(port)], lavishEnv);
        } finally {
          await rm(temp, { recursive: true, force: true, maxRetries: 10 });
        }
      }
    }
  },
);
