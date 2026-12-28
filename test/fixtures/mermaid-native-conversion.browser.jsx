/* global DOMParser, location */

import { parseMermaidToExcalidraw } from "@excalidraw/mermaid-to-excalidraw";
import { convertToExcalidrawElements } from "@excalidraw/excalidraw";

import { sceneIsImageFallback } from "../../src/whiteboard-core.js";

const DIAGRAMS = {
  flowchart: `flowchart LR
  subgraph client [Client side]
    ui[Web UI] --> sdk[SDK]
  end
  sdk -->|HTTPS| api[API]`,
  sequence: `sequenceDiagram
  User->>Server: Request
  alt expired
    Server-->>User: 401
  else valid
    Server-->>User: 200
  end`,
  class: `classDiagram
  class Animal {
    +String name
  }
  Animal <|-- Dog`,
  er: `erDiagram
  CUSTOMER ||--o{ ORDER : places
  CUSTOMER {
    string name
    int id PK
  }`,
  state: `stateDiagram-v2
  [*] --> Idle
  Idle --> Running : start
  Running --> Idle : stop
  state Running {
    [*] --> Warm
  }`,
};

const SEQUENCE_IMAGE_FALLBACK = `sequenceDiagram
  autonumber
  A->>B: Request
  A-xB: Lost
  A<<->>B: Sync`;

async function convert(source) {
  const { elements: skeletons } = await parseMermaidToExcalidraw(source, { themeVariables: { fontSize: "16px" } });
  const elements = convertToExcalidrawElements(skeletons, { regenerateIds: false });
  const lines = elements.filter((element) => element.type === "line");
  return {
    imageFallback: sceneIsImageFallback(elements),
    ids: elements.filter((element) => element.type !== "text").map((element) => element.id),
    texts: elements.filter((element) => element.type === "text").map((element) => element.text),
    emptyLines: lines.filter((element) => element.width < 1 && element.height < 1).length,
    lines: lines.length,
    arrowPoints: elements.filter((element) => element.type === "arrow").map((element) => element.points.length),
  };
}

async function convertToImage(source) {
  const { elements: skeletons, files } = await parseMermaidToExcalidraw(source, {
    themeVariables: { fontSize: "16px" },
  });
  const elements = convertToExcalidrawElements(skeletons, { regenerateIds: false });
  const [file] = Object.values(files || {});
  const bytes = Uint8Array.from(atob(file.dataURL.split(",")[1]), (char) => char.charCodeAt(0));
  const svg = new DOMParser().parseFromString(new TextDecoder().decode(bytes), "text/html");
  const references = [...svg.querySelectorAll("[marker-start], [marker-end]")].flatMap((element) =>
    ["marker-start", "marker-end"].flatMap((name) => element.getAttribute(name)?.match(/#([^)"']+)/)?.[1] ?? []),
  );
  return {
    imageFallback: sceneIsImageFallback(elements),
    markerReferences: references.length,
    danglingMarkers: references.filter((id) => !svg.getElementById(id)),
  };
}

async function run() {
  const diagrams = {};
  for (const [name, source] of Object.entries(DIAGRAMS)) diagrams[name] = await convert(source);
  return { pass: true, diagrams, sequenceImage: await convertToImage(SEQUENCE_IMAGE_FALLBACK) };
}

function report(result) {
  location.replace(`/result?value=${encodeURIComponent(JSON.stringify(result))}`);
}

run().then(
  (result) => report(result),
  (error) => report({ pass: false, error: error?.stack || String(error) }),
);
