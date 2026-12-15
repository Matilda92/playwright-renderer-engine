const { Node } = require("../../model/Node");
const { RenderTree } = require("../../tree/RenderTree");

async function renderTree(context) {
  const document = context.document;
  const registry = context.services.registry;

  const slides = document.slides.map(
    (slide, slideIndex) => {
      const layout =
        registry.layouts[slide.layout] ||
        document.layout;

      if (!layout) {
        throw new Error(
          `Unable to resolve layout "${slide.layout}".`
        );
      }

      if (typeof layout.buildSlide === "function") {
        return layout.buildSlide(
          slide,
          document,
          context.services,
          slideIndex
        );
      }

      throw new Error(
        `Layout "${slide.layout}" does not support per-slide rendering.`
      );
    }
  );

  const root = new Node(
    "main",
    { className: "carousel" },
    slides
  );

  context.document.renderTree =
    new RenderTree(root);

  context.document.transition(
    "render_tree_built"
  );
}

module.exports = { renderTree };
