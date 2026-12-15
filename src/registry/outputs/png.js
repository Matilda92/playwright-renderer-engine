module.exports = {
  id: "png",
  version: "1.0",
  type: "output",

  capabilities() {
    return {
      input: ["renderSession"],
      output: ["artifact"],
      requires: ["renderer"],
      provides: ["image"]
    };
  },

  async supports(context) {
    return !!context.document.html;
  },

  async run(context) {
    const session = await context.services.renderer.render(context.document);
    const page = session.page;

    const slideCount = await page.locator(".slide").count();
    const artifacts = [];

    for (let i = 0; i < slideCount; i++) {
      const slide = page.locator(".slide").nth(i);

      const buffer = await slide.screenshot();

      artifacts.push({
        kind: "image",
        role: "slide",
        format: "png",
        slideIndex: i,
        filename: `slide-${i + 1}.png`,
        content: buffer,
        encoding: null
      });
    }

    await session.close();

    return artifacts;
  }
};
