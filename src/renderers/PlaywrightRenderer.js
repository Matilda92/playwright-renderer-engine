const { chromium } = require("playwright");
class RenderSession {
  constructor(browser, context, page) {
    this.browser = browser;
    this.context = context;
    this.page = page;
  }
  async screenshot(options = {}) { return this.page.screenshot(options); }
  async pdf(options = {}) { return this.page.pdf(options); }
  async evaluate(fn, arg) { return this.page.evaluate(fn, arg); }
  async close() {
    await this.context.close().catch(() => {});
    await this.browser.close().catch(() => {});
  }
}
class PlaywrightRenderer {
  constructor(config, logger) {
    this.config = config;
    this.logger = logger;
  }
  async render(document) {
    const browser = await chromium.launch({
      headless: true,
      args: this.config.playwright.launchArgs
    });
    const context = await browser.newContext({ viewport: document.viewport });
    const page = await context.newPage();
    const diagnostics = { console: [], pageErrors: [], requestFailures: [] };
    page.on("console", (msg) => { if (msg.type() === "error") diagnostics.console.push(msg.text()); });
    page.on("pageerror", (err) => diagnostics.pageErrors.push(err.message));
    page.on("requestfailed", (req) => diagnostics.requestFailures.push(`${req.method()} ${req.url()}`));
    await page.setContent(document.html, { waitUntil: "load", timeout: this.config.playwright.pageTimeout });
    await page.waitForLoadState("networkidle", { timeout: this.config.playwright.pageTimeout }).catch(() => {});
    await page.evaluate(async () => {
      await Promise.all(
        Array.from(document.images).map(async (image) => {
          if (!image.complete) {
            await new Promise((resolve) => {
              image.addEventListener("load", resolve, { once: true });
              image.addEventListener("error", resolve, { once: true });
            });
          }

          if (typeof image.decode === "function") {
            await image.decode().catch(() => {});
          }
        })
      );
    });
    await page.waitForTimeout(200);
    document.diagnostics.push(...diagnostics.console, ...diagnostics.pageErrors, ...diagnostics.requestFailures);
    return new RenderSession(browser, context, page);
  }
}
module.exports = { PlaywrightRenderer, RenderSession };
