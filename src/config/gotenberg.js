function createGotenbergConfig() {
  return {
    baseUrl: process.env.GOTENBERG_URL || "http://localhost:3000"
  };
}
module.exports = { createGotenbergConfig };
