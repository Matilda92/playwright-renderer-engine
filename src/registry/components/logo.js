const { Node } = require("../../model/Node");

module.exports = {
  id: "logo",
  version: "1.0",
  type: "component",

  capabilities() {
    return {
      input: ["component", "brand"],
      output: ["node"],
      requires: [],
      provides: ["brand-logo"]
    };
  },

  validate() {
    return [];
  },

  render(component, services, context = {}) {
    const brand = context.document?.brand || {};
    const logo = brand.logo || {};
    const src = component.props.src || logo.src || "";

    if (!src) {
      return new Node("span", {
        className: "brand-wordmark",
        text: brand.name || ""
      });
    }

    const size = [
      "small",
      "medium",
      "large"
    ].includes(component.props.size)
      ? component.props.size
      : "medium";

    return new Node("img", {
      className: `brand-logo brand-logo--${size}`,
      src,
      alt:
        component.props.alt ||
        logo.alt ||
        brand.name ||
        "Brand logo"
    });
  }
};
