const { Document } = require("../../model/Document");
const { Slide } = require("../../model/Slide");
const { Component } = require("../../model/Component");

async function buildDocument(context) {
  const payload = context.payload;
  const doc = new Document();

  doc.id =
    payload.document.id ||
    context.jobId;

  doc.version = payload.version;

  doc.viewport = {
    width:
      payload.document.width ||
      context.services.config.renderer.viewport.width,
    height:
      payload.document.height ||
      context.services.config.renderer.viewport.height
  };

  doc.document = payload.document;
  doc.brand = payload.brand;
  doc.design = payload.design;
  doc.outputs = payload.outputs;

  doc.metadata = {
    ...(payload.document.metadata || {}),
    title: payload.document.title || "",
    purpose: payload.document.purpose || "",
    platform: payload.document.platform || "",
    language: payload.document.language || ""
  };

  doc.tokens =
    context.resolvedTheme?.tokens || {};

  doc.theme = context.resolvedTheme
    ? {
        ...context.resolvedTheme,
        css: context.themeCss
      }
    : null;

  // Legacy/default document-level layout.
  doc.layout =
    context.services.registry.layouts[
      payload.layout
    ];

  doc.slides = payload.slides.map(
    (slide, slideIndex) =>
      new Slide({
        id: slide.id || `slide-${slideIndex + 1}`,
        role: slide.role || "content",
        layout:
          slide.layout ||
          payload.design.defaultLayout ||
          payload.layout,
        background: slide.background || {},
        branding: slide.branding || {},
        composition: slide.composition || {},
        metadata: slide.metadata || {},
        components: slide.components.map(
          (component, componentIndex) =>
            new Component({
              id:
                component.id ||
                `c-${slideIndex + 1}-${componentIndex + 1}`,
              type: component.type,
              version: component.version || "1.0",
              props: { ...component }
            })
        )
      })
  );

  doc.transition("built");
  context.document = doc;
}

module.exports = { buildDocument };
