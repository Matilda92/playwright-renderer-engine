const { Node } = require("../../model/Node");
const {
  findComponent,
  findBodyComponent,
  renderComponent,
  buildSlideNode
} = require("../layoutHelpers");

module.exports = {
  id: "hero",
  version: "1.1",
  type: "layout",

  capabilities() {
    return {
      input: ["document"],
      output: ["renderTree"],
      requires: ["title"],
      provides: ["hero"]
    };
  },

  validate(document) {
    const types = document.slides.flatMap((slide) =>
      slide.components.map((component) => component.type)
    );

    return types.includes("title")
      ? []
      : ["hero layout requires title"];
  },

  buildSlide(slide, document, services, slideIndex) {
    const image = findComponent(slide, "image");
    const title = findComponent(slide, "title");
    const body = findBodyComponent(slide);

    const children = [];

    if (image) {
      children.push(
        new Node("div", { className: "hero-media" }, [
          renderComponent(
            services,
            image,
            document,
            slide,
            slideIndex
          )
        ])
      );
    }

    children.push(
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
    );

    return buildSlideNode(
      "hero",
      slide,
      document,
      slideIndex,
      children
    );
  },

  build(document, services) {
    return new Node(
      "main",
      { className: "carousel" },
      document.slides.map((slide, index) =>
        this.buildSlide(
          slide,
          document,
          services,
          index
        )
      )
    );
  }
};
