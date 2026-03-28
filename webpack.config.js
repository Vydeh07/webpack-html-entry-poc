const path = require("path");
const HtmlEntryPlugin = require("./lib/HtmlEntryPlugin");

module.exports = {
  mode: "development",
  entry: "./src/index.html",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.[contenthash].js"
  },
  module: {
    rules: [
      {
        test: /\.html$/,
        type: "html"  // ← this sets settings.type correctly at rule-match time
      }
    ]
  },
  plugins: [new HtmlEntryPlugin()]
};
