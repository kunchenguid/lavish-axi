import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

// Exercise the two shipped closures without exposing a test API to the artifact.
const chrome = await readFile(new URL("../src/chrome-client.js", import.meta.url), "utf8");
const sdk = await readFile(new URL("../src/artifact-sdk.js", import.meta.url), "utf8");
function run(source, name, context) {
  const body = source.match(new RegExp(`^( *)function ${name}\\([^]*?^\\1}`, "m"));
  assert.ok(body);
  vm.runInNewContext(`${body[0]}\n${name}()`, context);
}

test("the outer keyboard, dock and pan clip the annotation viewport in frame coordinates", () => {
  const messages = [];
  const visualViewport = { offsetLeft: 50, offsetTop: 80, width: 382, height: 234 };
  const context = {
    artifactLoadToken: "current",
    window: { visualViewport, matchMedia: () => ({ matches: true }) },
    document: { documentElement: { style: { setProperty() {} } } },
    frame: { getBoundingClientRect: () => ({ left: 10, top: 56, right: 600, bottom: 700 }) },
    panel: { getBoundingClientRect: () => ({ top: 254 }) },
    isMobileSheet: () => true,
    postToFrame: (message) => messages.push(message),
  };
  run(chrome, "syncVisualViewport", context);
  assert.deepEqual(
    { ...messages[0] },
    {
      type: "lavish:annotationViewport",
      artifact_load_token: "current",
      left: 40,
      top: 24,
      width: 382,
      height: 174,
    },
  );

  // Unfolding puts the panel beside the frame, not over it.
  context.isMobileSheet = () => false;
  Object.assign(visualViewport, { offsetLeft: 0, offsetTop: 0, width: 951, height: 585 });
  run(chrome, "syncVisualViewport", context);
  assert.deepEqual(
    { ...messages[1] },
    {
      type: "lavish:annotationViewport",
      artifact_load_token: "current",
      left: 0,
      top: 0,
      width: 590,
      height: 529,
    },
  );
});

test("a wide touch frame follows the visible bottom instead of the original target", () => {
  const style = Object.create({ setProperty() {} });
  const card = { style, classList: { toggle() {} }, offsetHeight: 160, offsetWidth: 366 };
  const context = {
    card,
    rect: { left: 400, bottom: 520 },
    // An out-of-process frame can report a mouse even on a touch host.
    window: { innerWidth: 951, innerHeight: 585, matchMedia: () => ({ matches: false }) },
    annotationViewport: { left: 40, top: 24, width: 382, height: 174 },
  };
  run(sdk, "positionCard", context);
  assert.deepEqual({ ...card.style }, { left: "48px", top: "32px", width: "366px", maxHeight: "162px" });

  context.annotationViewport = { left: 0, top: 0, width: 951, height: 585 };
  run(sdk, "positionCard", context);
  assert.deepEqual({ ...card.style }, { left: "400px", top: "419px", width: "320px", maxHeight: "573px" });
});

test("a mouse desktop keeps its original anchor and margin even at short heights", () => {
  const card = { style: {}, offsetWidth: 320, offsetHeight: 250 };
  run(sdk, "positionCard", {
    card,
    rect: { left: 700, bottom: 220 },
    annotationViewport: null,
    window: { innerWidth: 951, innerHeight: 350, matchMedia: () => ({ matches: false }) },
  });
  assert.deepEqual(card.style, { left: "619px", top: "88px" });
});
