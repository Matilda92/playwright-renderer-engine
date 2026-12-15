function getToken(tokens, group, key, fallback = "") {
  return tokens?.[group]?.[key] ?? fallback;
}

function resolveColor(tokens, token, fallback = "transparent") {
  if (!token) return fallback;
  return getToken(tokens, "colors", token, fallback);
}

function buildBackgroundStyle(background = {}, tokens = {}) {
  const type = background.type || "solid";

  if (type === "gradient") {
    const from = resolveColor(
      tokens,
      background.fromToken,
      getToken(tokens, "colors", "primary", "#520000")
    );

    const to = resolveColor(
      tokens,
      background.toToken,
      getToken(tokens, "colors", "secondary", "#660000")
    );

    const direction = background.direction || "135deg";

    return `background:linear-gradient(${direction},${from},${to})`;
  }

  if (type === "image" && background.src) {
    const overlay = resolveColor(
      tokens,
      background.overlayToken,
      "#000000"
    );

    const opacity = Number.isFinite(background.overlayOpacity)
      ? Math.min(Math.max(background.overlayOpacity, 0), 1)
      : 0.45;

    const overlayPercent = Math.round(opacity * 100);

    return [
      `background-image:linear-gradient(` +
        `color-mix(in srgb, ${overlay} ${overlayPercent}%, transparent),` +
        `color-mix(in srgb, ${overlay} ${overlayPercent}%, transparent)` +
        `),url("${background.src}")`,
      "background-size:cover",
      "background-position:center"
    ].join(";");
  }

  const color = resolveColor(
    tokens,
    background.colorToken,
    getToken(tokens, "colors", "background", "#ffffff")
  );

  return `background:${color}`;
}

function buildSlideStyle(slide, document) {
  const styles = [
    buildBackgroundStyle(slide.background, document.tokens),
    `width:${document.viewport.width}px`,
    `height:${document.viewport.height}px`
  ];

  return styles.filter(Boolean).join(";");
}

function componentColorStyle(component, document, fallbackToken = "text") {
  const token =
    component?.props?.colorToken ||
    fallbackToken;

  const color = resolveColor(
    document.tokens,
    token,
    getToken(document.tokens, "colors", fallbackToken, "#111111")
  );

  return `color:${color}`;
}

module.exports = {
  getToken,
  resolveColor,
  buildBackgroundStyle,
  buildSlideStyle,
  componentColorStyle
};
