const { Node } = require("../../model/Node");
const {
  componentColorStyle
} = require("../../utils/design");

module.exports = {
  id: "title",
  version: "1.2",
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
    return component.props.text || component.props.title
      ? []
      : ["title requires text"];
  },

  render(component, services, context = {}) {
    const text =
      component.props.text ||
      component.props.title ||
      "";

    const document = context.document || {
      tokens: {}
    };

    const emphasis = [
      "normal",
      "high",
      "display"
    ].includes(component.props.emphasis)
      ? component.props.emphasis
      : "normal";

    const styles = ["overflow:visible", "text-overflow:clip"];

    if (component.props.colorToken || context.isDark) {
      const colorComponent = context.isDark
        ? { props: { colorToken: "inverseText" } }
        : component;

      styles.unshift(
        componentColorStyle(colorComponent, document, "text")
      );
    }

    return new Node("h1", {
      className: `title title--${emphasis}`,
      text,
      style: styles.join(";")
    });
  }
};
