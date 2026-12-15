const { createConfig } = require("./config");
const { createPipeline } = require("./pipeline");
const { loadRegistry } = require("./registry/loadRegistry");
const { Logger } = require("./services/Logger");
const { CacheService } = require("./services/CacheService");
const { GotenbergService } = require("./services/GotenbergService");
const { PlaywrightRenderer } = require("./renderers/PlaywrightRenderer");
const { StorageService } = require("./storage/StorageService");
const { AssetManager } = require("./assets/AssetManager");
const { CleanupService } = require("./services/CleanupService");

function getCleanupMinutes() {
  const value = Number(process.env.CLEANUP_MINUTES);

  if (!Number.isFinite(value) || value <= 0) {
    return 10;
  }

  return value;
}

async function createServices(jobId) {
  const config = createConfig();
  const logger = new Logger(config);
  const cache = new CacheService(config);
  const registry = await loadRegistry(config, logger);
  const storage = new StorageService(config, jobId);
  const renderer = new PlaywrightRenderer(config, logger);
  const gotenberg = new GotenbergService(config, logger);
  const assets = new AssetManager(storage, config);
  const cleanup = new CleanupService(storage, logger, getCleanupMinutes());

  return {
    config,
    logger,
    cache,
    registry,
    storage,
    renderer,
    gotenberg,
    assets,
    cleanup
  };
}

async function run(payload, jobId = `job-${Date.now()}`) {
  const services = await createServices(jobId);
  const pipeline = createPipeline(services);
  const context = {
    jobId,
    payload,
    services,
    events: [],
    metrics: {},
    manifest: {}
  };

  const result = await pipeline.run(context);

  if (result.document.state === "completed") {
    services.cleanup.schedule();
  }

  return result;
}

if (require.main === module) {
  const payload = require("../examples/payload.json");

  run(payload, "job-demo-001")
    .then((result) => {
      console.log(
        JSON.stringify(
          {
            state: result.document.state,
            manifest: result.manifest,
            errors: result.document.errors
          },
          null,
          2
        )
      );
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}

module.exports = { run };
