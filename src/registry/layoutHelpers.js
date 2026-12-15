const { Node } = require("../model/Node");
const {
  buildSlideStyle
} = require("../utils/design");

function findComponent(slide, type) {
  return slide.components.find(
    (component) => component.type === type
  );
}

function findBodyComponent(slide) {
  return (
    findComponent(slide, "paragraph") ||
    findComponent(slide, "list")
  );
}

function renderComponent(
  services,
  component,
  document,
  slide,
  slideIndex
) {
  if (!component) return null;

  const plugin =
    services.registry.components[component.type];

  if (!plugin) return null;

  const background = resolveSlideBackground(
    slide,
    document,
    slideIndex
  );

  const darkTokens = new Set([
    "primary",
    "secondary"
  ]);

  const isDark =
    background.type === "gradient" ||
    darkTokens.has(background.colorToken);

  return plugin.render(component, services, {
    document,
    slide,
    slideIndex,
    isDark
  });
}

function createSyntheticComponent(type, props = {}) {
  return {
    type,
    props
  };
}

function renderBrandHeader(
  services,
  document,
  slide,
  slideIndex
) {
  if (slide.branding?.showLogo === false) {
    return null;
  }

  const isFirstSlide = slideIndex === 0;
  const brand = document.brand || {};

  const logo = services.registry.components.logo.render(
    createSyntheticComponent("logo", {
      size: isFirstSlide ? "large" : "medium"
    }),
    services,
    {
      document,
      slide,
      slideIndex
    }
  );

  if (!isFirstSlide) {
    return new Node(
      "header",
      {
        className:
          "brand-header brand-header--compact"
      },
      [logo].filter(Boolean)
    );
  }

  const children = [logo];

  if (brand.tagline) {
    children.push(
      new Node("p", {
        className: "brand-header-tagline",
        text: brand.tagline
      })
    );
  }

  return new Node(
    "header",
    {
      className:
        "brand-header brand-header--intro"
    },
    children.filter(Boolean)
  );
}

function renderBrandFooter(
  services,
  document,
  slide,
  slideIndex
) {
  if (slide.branding?.showFooter === false) {
    return null;
  }

  const enabled =
    document.brand?.footer?.enabled !== false;

  if (!enabled) return null;

  return services.registry.components.footer.render(
    createSyntheticComponent("footer", {
      style:
        document.design?.footerStyle ||
        "brand-line"
    }),
    services,
    {
      document,
      slide,
      slideIndex
    }
  );
}

function resolveSlideBackground(slide, document, slideIndex) {
  const pattern = document.theme?.slideBackground;

  if (
    pattern?.type === "alternating" &&
    Number.isInteger(slideIndex)
  ) {
    const token =
      slideIndex % 2 === 0
        ? pattern.lightToken
        : pattern.darkToken;

    if (token) {
      return {
        type: "solid",
        colorToken: token
      };
    }
  }

  return slide.background || {};
}

function buildSlideNode(
  className,
  slide,
  document,
  slideIndex,
  children
) {
  const background = resolveSlideBackground(
    slide,
    document,
    slideIndex
  );

  const darkTokens = new Set([
    "primary",
    "secondary"
  ]);

  const isDark =
    background.type === "gradient" ||
    darkTokens.has(background.colorToken);

  return new Node(
    "section",
    {
      className: `${className} slide slide--${isDark ? "dark" : "light"}`,
      "data-slide-index": slideIndex,
      "data-slide-id": slide.id,
      "data-slide-role": slide.role,
      style: buildSlideStyle(
        {
          ...slide,
          background
        },
        document
      )
    },
    children.filter(Boolean)
  );
}

module.exports = {
  findComponent,
  findBodyComponent,
  renderComponent,
  renderBrandHeader,
  renderBrandFooter,
  buildSlideNode
};
