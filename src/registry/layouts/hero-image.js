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
  id: "hero-image",
  version: "1.1",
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

    const footer = renderBrandFooter(
      services,
      document,
      slide,
      slideIndex
    );

    const mainContent = new Node(
      "div",
      { className: "hero-copy-main" },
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

    const content = new Node(
      "div",
      { className: "content-column" },
      [
        header,
        mainContent,
        footer
      ].filter(Boolean)
    );

    const media = image
      ? new Node(
          "div",
          { className: "media-column" },
          [
            new Node(
              "div",
              { className: "hero-media" },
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
          ]
        )
      : null;

    const shell = new Node(
      "div",
      { className: "layout-shell" },
      [content, media].filter(Boolean)
    );

    return buildSlideNode(
      "hero-image-layout",
      slide,
      document,
      slideIndex,
      [shell]
    );
  }
};
