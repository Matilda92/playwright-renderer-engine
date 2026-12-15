const { deepMerge } = require("../../utils/deepMerge");

function brandToTokens(brand = {}) {
  const tokens = {};

  if (brand.colors && typeof brand.colors === "object") {
    tokens.colors = { ...brand.colors };
  }

  if (
    brand.typography &&
    typeof brand.typography === "object"
  ) {
    tokens.typography = {
      ...brand.typography,

      // Preserve compatibility with the current theme CSS.
      fontFamily:
        brand.typography.bodyFont ||
        brand.typography.headingFont ||
        brand.typography.fontFamily
    };
  }

  if (brand.shape && typeof brand.shape === "object") {
    tokens.shape = { ...brand.shape };

    if (brand.shape.radius) {
      tokens.radius = {
        sm: brand.shape.radius,
        md: brand.shape.radius,
        lg: brand.shape.radius
      };
    }
  }

  tokens.brand = {
    id: brand.id || "",
    name: brand.name || "",
    tagline: brand.tagline || "",
    logo: brand.logo || null,
    footer: brand.footer || {}
  };

  return tokens;
}

async function resolveTheme(context) {
  const theme =
    context.services.registry.themes[
      context.payload.theme
    ];

  if (!theme) {
    throw new Error(
      `Unsupported theme: ${context.payload.theme}`
    );
  }

  const brandTokens = brandToTokens(
    context.payload.brand
  );

  const tokens = deepMerge(
    theme.tokens || {},
    brandTokens
  );

  context.resolvedTheme = {
    ...theme,
    tokens
  };

  context.themeCss = theme.toCSS
    ? theme.toCSS(tokens)
    : "";
}

module.exports = { resolveTheme };
