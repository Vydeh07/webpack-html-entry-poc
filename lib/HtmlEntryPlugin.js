"use strict";

const { RawSource } = require("webpack-sources");

const PLUGIN_NAME = "HtmlEntryPlugin";
const HTML_MODULE_TYPE = "html";

class HtmlParser {
  parse(source, state) {
    console.log(`[HtmlEntryPlugin] Parsing HTML — extracting dependencies`);
    const scriptRegex = /<script[^>]+src=["']([^"']+)["'][^>]*>/gi;
    let match;
    while ((match = scriptRegex.exec(source)) !== null) {
      console.log(`  ✓ <script src>: ${match[1]}`);
    }
    const linkRegex = /<link[^>]+href=["']([^"']+)["'][^>]*>/gi;
    while ((match = linkRegex.exec(source)) !== null) {
      console.log(`  ✓ <link href>: ${match[1]}`);
    }
    return state;
  }
}

class HtmlGenerator {
  getTypes() {
    return new Set(["javascript"]);
  }

  getSize(module, type) {
    return 0;
  }

  // Required by NormalModule.updateHash()
  updateHash(hash, context) {
    hash.update("html-generator");
  }

  generate(module, generateContext) {
    console.log(`[HtmlEntryPlugin] Generator: emitting processed HTML module`);
    return new RawSource(
      "/* HtmlEntryPlugin — HTML parsed, dependencies discovered */"
    );
  }
}

class HtmlEntryPlugin {
  apply(compiler) {
    compiler.hooks.compilation.tap(
      PLUGIN_NAME,
      (compilation, { normalModuleFactory }) => {
        normalModuleFactory.hooks.createParser
          .for(HTML_MODULE_TYPE)
          .tap(PLUGIN_NAME, () => new HtmlParser());

        normalModuleFactory.hooks.createGenerator
          .for(HTML_MODULE_TYPE)
          .tap(PLUGIN_NAME, () => new HtmlGenerator());
      }
    );
  }
}

module.exports = HtmlEntryPlugin;
