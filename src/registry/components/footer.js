const { Node } = require("../../model/Node");

function link(href, label, className) {
  if (!href || !label) return null;
  return new Node("a", {
    className,
    href,
    target: "_blank",
    rel: "noopener noreferrer",
    text: label
  });
}

function separator() {
  return new Node("span", {
    className: "footer-separator",
    text: "\u00B7"
  });
}

module.exports = {
  id: "footer",
  version: "2.0",
  type: "component",

  capabilities() {
    return {
      input: ["component", "brand"],
      output: ["node"],
      requires: [],
      provides: ["brand-footer"]
    };
  },

  validate() {
    return [];
  },

  render(component, services, context = {}) {
    const document = context.document || {};
    const brand = document.brand || {};
    const social = brand.social || {};
    const slideIndex = Number.isInteger(context.slideIndex)
      ? context.slideIndex
      : 0;
    const showSlideNumber =
      component.props.showSlideNumber ??
      brand.footer?.showSlideNumber ??
      true;

    const items = [
      link(brand.website, "Website", "footer-contact footer-website"),
      link(
        social.linkedin || brand.linkedin,
        "LinkedIn",
        "footer-contact footer-linkedin"
      )
    ].filter(Boolean);

    const children = [];
    items.forEach((item, index) => {
      if (index > 0) children.push(separator());
      children.push(item);
    });

    if (brand.email) {
      if (children.length) children.push(separator());
      children.push(
        new Node("span", {
          className: "footer-email-text",
          text: brand.email
        })
      );
    }

    const row = [
      new Node(
        "nav",
        {
          className: "footer-contact-group",
          "aria-label": `${brand.name || "Brand"} links`
        },
        children
      )
    ];

    if (showSlideNumber) {
      row.push(
        new Node("span", {
          className: "footer-slide-number",
          text: String(slideIndex + 1).padStart(2, "0")
        })
      );
    }

    return new Node("footer", { className: "brand-footer" }, row);
  }
};
