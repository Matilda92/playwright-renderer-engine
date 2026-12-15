async function normalizePayload(context) {
  const input = context.payload || {};

  const document = {
    ...(input.document && typeof input.document === "object"
      ? input.document
      : {})
  };

  const brand = {
    ...(input.brand && typeof input.brand === "object"
      ? input.brand
      : {})
  };

  const design = {
    ...(input.design && typeof input.design === "object"
      ? input.design
      : {})
  };

  const defaultLayout =
    design.defaultLayout ||
    input.layout ||
    "hero";

  const slides = Array.isArray(input.slides)
    ? input.slides.map((slide, index) => ({
        ...slide,
        id: slide.id || `slide-${index + 1}`,
        role: slide.role || "content",
        layout: slide.layout || defaultLayout,
        background:
          slide.background &&
          typeof slide.background === "object"
            ? slide.background
            : {},
        branding:
          slide.branding &&
          typeof slide.branding === "object"
            ? slide.branding
            : {},
        composition:
          slide.composition &&
          typeof slide.composition === "object"
            ? slide.composition
            : {},
        metadata:
          slide.metadata &&
          typeof slide.metadata === "object"
            ? slide.metadata
            : {},
        components: Array.isArray(slide.components)
          ? slide.components
          : []
      }))
    : [];

  context.payload = {
    version: input.version || "1.0",
    theme: input.theme || "minimal",

    // Retained for complete v1 compatibility.
    layout: input.layout || defaultLayout,

    document,
    brand,
    design,
    slides,

    outputs: {
      png: { enabled: true },
      pdf: { enabled: true },
      html: { enabled: true },
      metadata: { enabled: true },
      ...(input.outputs &&
      typeof input.outputs === "object"
        ? input.outputs
        : {})
    }
  };
}

module.exports = { normalizePayload };
