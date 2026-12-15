module.exports = {
  id: "minimal",
  version: "1.0",
  type: "theme",
  tokens: {
    colors: { text: "#111111", accent: "#520000", background: "#ffffff" },
    spacing: { xs: "4px", sm: "8px", md: "16px", lg: "24px", xl: "40px" },
    radius: { sm: "8px", md: "16px", lg: "24px" },
    typography: { fontFamily: "Montserrat, system-ui, sans-serif" }
  },
  toCSS(tokens) {
    return `
      body{margin:0;background:${tokens.colors.background};color:${tokens.colors.text};font-family:${tokens.typography.fontFamily};}
      .hero{display:flex;flex-direction:column;gap:16px;padding:40px;}
      .title{font-size:48px;line-height:1.05;margin:0;}
      .paragraph{font-size:20px;line-height:1.5;margin:0;max-width:42rem;}
      .image{width:100%;height:auto;}
    `;
  }
};
