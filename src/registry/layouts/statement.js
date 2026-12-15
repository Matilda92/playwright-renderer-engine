const { Node } = require("../../model/Node");
const {
  findComponent,
  findBodyComponent,
  renderComponent,
  renderBrandHeader,
  renderBrandFooter,
  buildSlideNode
} = require("../layoutHelpers");

module.exports = {
  id: "statement",
  version: "1.0",
  type: "layout",

  buildSlide(slide, document, services, slideIndex) {
    const title = findComponent(slide, "title");
    const body = findBodyComponent(slide);
    const accent = findComponent(slide, "accent");

    const header = renderBrandHeader(
      services,
      document,
      slide,
      slideIndex
    );

    const main = new Node(
      "div",
      { className: "statement-main" },
      [
        renderComponent(
          services,
          title,
          document,
          slide,
          slideIndex
        ),
        renderComponent(
          services,
          body,
          document,
          slide,
          slideIndex
        ),
        renderComponent(
          services,
          accent,
          document,
          slide,
          slideIndex
        )
      ].filter(Boolean)
    );

    const footer = renderBrandFooter(
      services,
      document,
      slide,
      slideIndex
    );

    const shell = new Node(
      "div",
      { className: "layout-shell" },
      [header, main, footer].filter(Boolean)
    );

    return buildSlideNode(
      "statement-layout",
      slide,
      document,
      slideIndex,
      [shell]
    );
  }
};
