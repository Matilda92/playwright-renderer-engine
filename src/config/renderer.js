const path = require("path");

function createRendererConfig() {
  return {
    outputRoot: path.join(process.cwd(), "output"),
    publicBaseUrl:
      process.env.PUBLIC_BASE_URL ||
      "http://localhost:3005",
    viewport: {
      width: 1080,
      height: 1080
    }
  };
}

module.exports = { createRendererConfig };
