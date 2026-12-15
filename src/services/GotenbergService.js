const fs = require("node:fs/promises");

class GotenbergService {
  constructor(config, logger) {
    this.config = config;
    this.logger = logger;
  }

  async exportPDF(htmlPath) {
    const html = await fs.readFile(htmlPath);

    const form = new FormData();

    form.append(
      "files",
      new Blob([html], { type: "text/html" }),
      "index.html"
    );

    form.append("preferCssPageSize", "true");
    form.append("printBackground", "true");
    form.append("emulatedMediaType", "screen");
    form.append("waitDelay", "2s");

    form.append("marginTop", "0");
    form.append("marginBottom", "0");
    form.append("marginLeft", "0");
    form.append("marginRight", "0");

    const response = await fetch(
      `${this.config.gotenberg.baseUrl}/forms/chromium/convert/html`,
      {
        method: "POST",
        body: form
      }
    );

    if (!response.ok) {
      const text = await response.text().catch(() => "");

      throw new Error(
        `Gotenberg PDF export failed: ` +
        `${response.status} ${response.statusText} ${text}`
      );
    }

    return Buffer.from(await response.arrayBuffer());
  }
}

module.exports = { GotenbergService };
