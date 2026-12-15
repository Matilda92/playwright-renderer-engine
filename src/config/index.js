const { createRendererConfig } = require("./renderer");
const { createPlaywrightConfig } = require("./playwright");
const { createGotenbergConfig } = require("./gotenberg");
const { createPipelineConfig } = require("./pipeline");
function createConfig() {
  return {
    renderer: createRendererConfig(),
    playwright: createPlaywrightConfig(),
    gotenberg: createGotenbergConfig(),
    pipeline: createPipelineConfig(),
    cache: { enabled: true }
  };
}
module.exports = { createConfig };
