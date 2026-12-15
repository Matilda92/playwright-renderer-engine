function createPlaywrightConfig() {
  return {
    launchArgs: ["--no-sandbox"],
    pageTimeout: 30000,
    fontReadyTimeout: 5000
  };
}
module.exports = { createPlaywrightConfig };
