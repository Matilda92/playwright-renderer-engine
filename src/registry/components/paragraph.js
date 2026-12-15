const { Node } = require("../../model/Node");
const {
  componentColorStyle
} = require("../../utils/design");

module.exports = {
  id: "paragraph",
  version: "1.1",
  type: "component",

  capabilities() {
    return {
      input: ["component"],
      output: ["node"],
      requires: [],
      provides: ["text"]
    };
  },

  validate(component) {
    return (
      component.props.text ||
      component.props.body ||
      component.props.subtitle
    )
      ? []
      : ["paragraph requires text"];
  },

  render(component, services, context = {}) {
    const text =
      component.props.text ||
      component.props.body ||
      component.props.subtitle ||
      "";

    const document = context.document || {
      tokens: {}
    };

    const emphasis = [
      "subtle",
      "normal",
      "strong"
    ].includes(component.props.emphasis)
      ? component.props.emphasis
      : "normal";

    const maxLines = Number.isInteger(
      component.props.maxLines
    )
      ? component.props.maxLines
      : null;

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

    if (maxLines) {
      styles.push(
        "display:-webkit-box",
        `-webkit-line-clamp:${maxLines}`,
        "-webkit-box-orient:vertical",
        "overflow:hidden"
      );
    }

    return new Node("p", {
      className: `paragraph paragraph--${emphasis}`,
      text,
      style: styles.join(";")
    });
  }
};
