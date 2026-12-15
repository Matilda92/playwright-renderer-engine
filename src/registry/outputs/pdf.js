module.exports = {
  id: "pdf",
  version: "1.0",
  type: "output",
  capabilities() { return { input: ["html"], output: ["artifact"], requires: ["gotenberg"], provides: ["pdf"] }; },
  async supports(context) { return !!context.document.html; },
  async run(context) {
    const pdf = await context.services.gotenberg.exportPDF(`${context.services.storage.baseDir}/carousel.html`);
    return { kind: "pdf", filename: "carousel.pdf", content: pdf, encoding: null };
  }
};
