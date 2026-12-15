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
  id: "editorial",
  version: "1.0",
  type: "layout",

  buildSlide(slide, document, services, slideIndex) {
    const title = findComponent(slide, "title");
    const body = findBodyComponent(slide);
    const image = findComponent(slide, "image");
    const accent = findComponent(slide, "accent");

    const header = renderBrandHeader(
      services,
      document,
      slide,
      slideIndex
    );

    const copy = new Node(
      "div",
      { className: "editorial-copy" },
      [
        renderComponent(
          services,
          accent,
          document,
          slide,
          slideIndex
        ),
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
        )
      ].filter(Boolean)
    );

    const media = image
      ? new Node(
          "div",
          { className: "editorial-media" },
          [
            renderComponent(
              services,
              image,
              document,
              slide,
              slideIndex
            )
          ]
        )
      : null;

    const main = new Node(
      "div",
      { className: "editorial-main" },
      [copy, media].filter(Boolean)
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
      "editorial-layout",
      slide,
      document,
      slideIndex,
      [shell]
    );
  }
};
