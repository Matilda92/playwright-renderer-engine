const fs = require("fs/promises");

class CleanupService {
  constructor(storage, logger, delayMinutes = 10) {
    this.storage = storage;
    this.logger = logger;
    this.delayMinutes = delayMinutes;
    this.delayMs = delayMinutes * 60 * 1000;
  }

  schedule() {
    const jobDir = this.storage.baseDir;

    this.logger.info("cleanup.scheduled", {
      jobDir,
      delayMinutes: this.delayMinutes,
      delayMs: this.delayMs
    });

    setTimeout(async () => {
      try {
        await fs.rm(jobDir, {
          recursive: true,
          force: true
        });

        this.logger.info("cleanup.completed", {
          jobDir
        });
      } catch (err) {
        this.logger.error("cleanup.failed", {
          jobDir,
          error: err.message
        });
      }
    }, this.delayMs);
  }
}

module.exports = { CleanupService };
