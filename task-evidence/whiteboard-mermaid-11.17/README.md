# Whiteboard conversion with Mermaid 11.17.2

`demo.html` was opened with the built CLI (`node dist/cli.mjs demo.html --no-open --no-gate`) and captured in headless Chromium at 1500 by 1500.

- `before.png` - Mermaid 11.12.1 and the unpatched converter.
- `after.png` - Mermaid 11.17.2 and the patched converter.

The five demo diagrams (flowchart with subgraphs, sequence, class, ER, and state) stay editable shapes with the same layout.
Some diagrams outside this demo are drawn differently by Mermaid 11.17.2; `docs/invariants.md` lists the known differences.
Without the converter patch, Mermaid 11.17.2 turns subgraph flowcharts and class, ER, and state diagrams into images.
