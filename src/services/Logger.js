class Logger {
  constructor(config) { this.config = config; }
  info(event, data = {}) { console.log(JSON.stringify({ level: "info", event, ...data })); }
  warn(event, data = {}) { console.warn(JSON.stringify({ level: "warn", event, ...data })); }
  error(event, data = {}) { console.error(JSON.stringify({ level: "error", event, ...data })); }
}
module.exports = { Logger };
