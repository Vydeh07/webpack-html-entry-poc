# webpack-html-entry-poc

Proof of concept demonstrating native HTML entry point support inside Webpack's 
core compilation pipeline — built as part of GSoC 2026 proposal research.

## What this proves

- Registers `html` as a first-class module type via `normalModuleFactory.hooks.createParser`
- `HtmlParser` extracts `<script src>` and `<link href>` as dependency candidates
- `HtmlGenerator` implements the full `getTypes()` / `updateHash()` / `generate()` 
  interface required by `NormalModule`
- **webpack 5.105.4 compiles successfully** with `entry: './src/index.html'` — 
  zero plugins, zero loaders

## Output
```
[HtmlEntryPlugin] Parsing HTML — extracting dependencies
  ✓ <script src>: ./app.js
  ✓ <link href>: ./style.css
[HtmlEntryPlugin] Generator: emitting processed HTML module
webpack 5.105.4 compiled successfully in 61 ms
```

## Related
- webpack/webpack#536 — Entry points as HTML
- GSoC 2026 project idea: "Entry points as HTML"
