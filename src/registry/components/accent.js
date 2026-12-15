const { Node } = require("../../model/Node");
const {
  resolveColor
} = require("../../utils/design");

module.exports = {
  id: "accent",
  version: "1.0",
  type: "component",

  capabilities() {
    return {
      input: ["component"],
      output: ["node"],
      requires: [],
      provides: ["decoration"]
    };
  },

  validate() {
    return [];
  },

  render(component, services, context = {}) {
    const document = context.document || {
      tokens: {}
    };

    const shape = [
      "line",
      "block",
      "circle",
      "corner"
    ].includes(component.props.shape)
      ? component.props.shape
      : "line";

    const position = [
      "top",
      "bottom",
      "left",
      "right"
    ].includes(component.props.position)
      ? component.props.position
      : "bottom";

    const color = resolveColor(
      document.tokens,
      component.props.colorToken || "accent",
      "#B88989"
    );

    return new Node("span", {
      className:
        `accent accent--${shape} accent--${position}`,
      style: `--accent-color:${color}`
    });
  }
};
