const crypto = require("crypto");
class CacheService {
  constructor(config) { this.config = config; this.memory = new Map(); }
  hash(input) { return crypto.createHash("sha256").update(String(input)).digest("hex"); }
  key(parts) { return this.hash(JSON.stringify(parts)); }
  get(key) { return this.memory.get(key); }
  set(key, value) { this.memory.set(key, value); }
  has(key) { return this.memory.has(key); }
}
module.exports = { CacheService };
