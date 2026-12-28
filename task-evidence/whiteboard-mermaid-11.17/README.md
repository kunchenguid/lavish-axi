# Whiteboard conversion with Mermaid 11.17.2

`demo.html` was opened with the built CLI (`node dist/cli.mjs demo.html --no-open --no-gate`) and captured in headless Chromium at 1500 by 1500.

- `before.png` - Mermaid 11.12.1 and the unpatched converter.
- `after.png` - Mermaid 11.17.2 and the patched converter.

Flowchart (with subgraphs), sequence, class, ER, and state diagrams all stay editable shapes with the same layout.
Without the converter patch, Mermaid 11.17.2 turns subgraph flowcharts and class, ER, and state diagrams into images.
