const path = require("path");
const fsp = require("fs/promises");
class StorageService {
  constructor(config, jobId) {
    this.config = config;
    this.jobId = jobId;
    this.baseDir = path.join(config.renderer.outputRoot, jobId);
  }
  async save(filename, content, encoding = "utf8") {
    const full = path.join(this.baseDir, filename);
    await fsp.mkdir(path.dirname(full), { recursive: true });
    await fsp.writeFile(full, content, encoding === null ? undefined : encoding);
    return full;
  }
  async read(filename) { return fsp.readFile(path.join(this.baseDir, filename)); }
  async delete(filename) { return fsp.unlink(path.join(this.baseDir, filename)).catch(() => {}); }
  async exists(filename) {
    try { await fsp.access(path.join(this.baseDir, filename)); return true; }
    catch { return false; }
  }
}
module.exports = { StorageService };
