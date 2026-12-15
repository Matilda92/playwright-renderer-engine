const { Node } = require("../../model/Node");
const {
  componentColorStyle
} = require("../../utils/design");

module.exports = {
  id: "list",
  version: "1.1",
  type: "component",

  capabilities() {
    return {
      input: ["component"],
      output: ["node"],
      requires: ["items"],
      provides: ["list"]
    };
  },

  validate(component) {
    const items = component.props?.items;

    if (!Array.isArray(items)) {
      return ["list requires items array"];
    }

    if (items.length === 0) {
      return ["list requires at least one item"];
    }

    if (items.some((item) => typeof item !== "string")) {
      return ["list items must be strings"];
    }

    return [];
  },

  render(component, services, context = {}) {
    const document = context.document || {
      tokens: {}
    };

    const items = Array.isArray(component.props?.items)
      ? component.props.items
      : [];

    const ordered = component.props?.ordered === true;

    const emphasis = [
      "subtle",
      "normal",
      "strong"
    ].includes(component.props?.emphasis)
      ? component.props.emphasis
      : "normal";

    const tag = ordered ? "ol" : "ul";

    const children = items.map((item) =>
      new Node(
        "li",
        {
          className: "list-item",
          text: item
        }
      )
    );

    const styles = [];

    if (component.props.colorToken || context.isDark) {
      const colorComponent = context.isDark
        ? { props: { colorToken: "inverseText" } }
        : component;

      styles.push(
        componentColorStyle(
          colorComponent,
          document,
          emphasis === "subtle" ? "muted" : "text"
        )
      );
    }

    return new Node(
      tag,
      {
        className: `list list--${ordered ? "ordered" : "unordered"} list--${emphasis}`,
        style: styles.join(";")
      },
      children
    );
  }
};
