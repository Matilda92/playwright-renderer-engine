const { validateSchema } = require("./stages/validateSchema");
const { normalizePayload } = require("./stages/normalizePayload");
const { validateBusiness } = require("./stages/validateBusiness");
const { resolveTheme } = require("./stages/resolveTheme");
const { buildDocument } = require("./stages/buildDocument");
const { validateAssets } = require("./stages/validateAssets");
const { renderTree } = require("./stages/renderTree");
const { renderDocument } = require("./stages/renderDocument");
const { runtimeValidate } = require("./stages/runtimeValidate");
const { exportOutputs } = require("./stages/exportOutputs");
const { writeMetadata } = require("./stages/writeMetadata");
const { cleanup } = require("./stages/cleanup");

function createPipeline(services) {
  const stages = [
    validateSchema,
    normalizePayload,
    validateBusiness,
    resolveTheme,
    buildDocument,
    validateAssets,
    renderTree,
    renderDocument,
    runtimeValidate,
    exportOutputs,
    writeMetadata,
    cleanup
  ];

  return {
    async run(context) {
      for (const stage of stages) await stage(context);
      return context;
    }
  };
}

module.exports = { createPipeline };
