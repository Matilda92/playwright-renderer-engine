const { Node } = require("../../model/Node");

function buildImageStyle(props) {
  const styles = [];

  const fit = ["cover", "contain", "fill"].includes(
    props.fit
  )
    ? props.fit
    : "cover";

  const allowedPositions = new Set([
    "center",
    "top",
    "bottom",
    "left",
    "right"
  ]);

  const position = allowedPositions.has(props.position)
    ? props.position
    : "center";

  styles.push("width:100%");
  styles.push("height:100%");
  styles.push(`object-fit:${fit}`);
  styles.push(`object-position:${position}`);
  styles.push("display:block");

  if (props.aspectRatio) {
    styles.push(
      `aspect-ratio:${String(props.aspectRatio).replace(
        ":",
        "/"
      )}`
    );
  }

  return styles.join(";");
}

module.exports = {
  id: "image",
  version: "1.1",
  type: "component",

  capabilities() {
    return {
      input: ["component"],
      output: ["node"],
      requires: ["src"],
      provides: ["image"]
    };
  },

  validate(component) {
    return component.props.src
      ? []
      : ["image requires src"];
  },

  render(component) {
    const props = component.props;

    const treatment = [
      "none",
      "rounded",
      "full-bleed",
      "masked"
    ].includes(props.treatment)
      ? props.treatment
      : "none";

    return new Node(
      "img",
      {
        className: `image image--${treatment}`,
        src: props.src,
        alt: props.alt || "",
        loading: "eager",
        style: buildImageStyle(props)
      },
      []
    );
  }
};
