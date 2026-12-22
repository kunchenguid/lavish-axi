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

test("wide touch layout follows visible height but stays stable during pinch and keyboard pan", () => {
  const props = new Map();
  const visualViewport = { height: 547, offsetTop: 0, scale: 1 };
  const context = {
    artifactLoadToken: null,
    window: { visualViewport, innerHeight: 669, matchMedia: () => ({ matches: true }) },
    document: { documentElement: { style: { setProperty: (key, value) => props.set(key, value) } } },
    isMobileSheet: () => false,
  };
  for (const [height, offsetTop, scale, expected] of [
    [547, 0, 1, "547px"],
    [274, 0, 2, "547px"],
    [198, 30, 1, "547px"],
    [198, 0, 1, "198px"],
  ]) {
    Object.assign(visualViewport, { height, offsetTop, scale });
    run(chrome, "syncVisualViewport", context);
    assert.equal(props.get("--wide-touch-height"), expected);
  }
});

test("a wide touch frame follows the visible bottom instead of the original target", () => {
  const style = Object.create({ setProperty() {} });
  const card = { style, classList: { toggle() {} }, offsetHeight: 160, offsetWidth: 366 };
  const context = {
    card,
    textarea: { placeholder: "Original" },
    placeholder: "Original",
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

test("a short touch frame fits a single comment row and restores the original editor on resize", () => {
  const classes = new Map();
  const card = {
    style: Object.create({ setProperty() {} }),
    classList: { toggle: (key, value) => classes.set(key, value) },
    offsetHeight: 58,
  };
  const textarea = { placeholder: "Original" };
  const annotationViewport = { left: 0, top: 0, width: 386, height: 117 };
  const context = { card, textarea, placeholder: "Original", rect: { left: 0, bottom: 10 }, annotationViewport };
  for (const [width, height] of [
    [386, 117],
    [871, 142],
    [871, 182],
  ]) {
    Object.assign(annotationViewport, { width, height });
    run(sdk, "positionCard", context);
    assert.equal(classes.get("is-toolbar"), true);
    assert.equal(textarea.placeholder, "Comment…");
    assert.equal(card.style.width, width - 16 + "px");
    assert.equal(card.style.top, height - 64 + "px");
  }
  annotationViewport.height = 585;
  run(sdk, "positionCard", context);
  assert.equal(classes.get("is-toolbar"), false);
  assert.equal(textarea.placeholder, "Original");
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
