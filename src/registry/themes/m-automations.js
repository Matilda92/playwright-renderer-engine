module.exports = {
  id: "m-automations",
  version: "3.1",
  type: "theme",

  slideBackground: {
    type: "alternating",
    lightToken: "background",
    darkToken: "primary"
  },

  tokens: {
    colors: {
      primary: "#520000",
      secondary: "#7B1020",
      accent: "#D7A8AE",
      background: "#FFFDFC",
      surface: "#F8EEEE",
      text: "#171313",
      muted: "#766667",
      inverseText: "#FFFFFF"
    },
    spacing: {
      canvas: "52px",
      xs: "8px",
      sm: "16px",
      md: "24px",
      lg: "32px",
      xl: "52px"
    },
    radius: {
      sm: "12px",
      md: "24px",
      lg: "28px"
    },
    typography: {
      fontFamily: "Montserrat, Inter, system-ui, sans-serif",
      headingFont: "Montserrat, Inter, system-ui, sans-serif",
      bodyFont: "Montserrat, Inter, system-ui, sans-serif",
      headingWeight: 800,
      bodyWeight: 400,
      accentWeight: 600,
      titleNormalSize: "52px",
      titleHighSize: "56px",
      titleDisplaySize: "60px",
      paragraphSize: "34px"
    }
  },

  toCSS(tokens) {
    const c = tokens.colors || {};
    const s = tokens.spacing || {};
    const r = tokens.radius || {};
    const t = tokens.typography || {};

    return `
      *{box-sizing:border-box;}
      html,body{margin:0;padding:0;width:100%;min-height:100%;}
      body{
        background:${c.background};
        color:${c.text};
        font-family:${t.bodyFont || t.fontFamily};
      }
      .carousel{display:flex;flex-direction:column;align-items:flex-start;margin:0;padding:0;}
      .slide{
        position:relative;
        overflow:hidden;
        flex:none;
        padding:${s.canvas || "52px"};
        isolation:isolate;
      }
      .slide--light{color:${c.text};}
      .slide--dark{color:${c.inverseText};}
      .layout-shell{position:relative;z-index:1;width:100%;height:100%;min-width:0;}

      .title{
        margin:0;
        font-family:${t.headingFont || t.fontFamily};
        font-weight:${t.headingWeight || 800};
        letter-spacing:-.04em;
        line-height:1.02;
      }
      .title--normal{font-size:${t.titleNormalSize || "52px"};}
      .title--high{font-size:${t.titleHighSize || "56px"};}
      .title--display{font-size:${t.titleDisplaySize || "60px"};}
      .slide--light .title{color:${c.primary};}
      .slide--dark .title{color:${c.inverseText};}

      .paragraph{
        margin:0;
        max-width:720px;
        font-family:${t.bodyFont || t.fontFamily};
        font-size:${t.paragraphSize || "34px"};
        line-height:1.4;
        white-space:pre-line;
      }
      .paragraph--strong{font-weight:${t.accentWeight || 600};}
      .paragraph--subtle{color:${c.muted};}
      .slide--dark .paragraph{color:${c.inverseText};}

      .list{
        margin:0;
        padding-left:1.35em;
        max-width:720px;
        font-family:${t.bodyFont || t.fontFamily};
        font-size:${t.paragraphSize || "34px"};
        line-height:1.35;
      }
      .list--strong{font-weight:${t.accentWeight || 600};}
      .list--subtle{color:${c.muted};}
      .slide--dark .list{color:${c.inverseText};}
      .list-item{
        margin:0 0 14px;
        padding-left:.2em;
      }
      .list-item:last-child{margin-bottom:0;}
      .list--ordered .list-item::marker,
      .list--unordered .list-item::marker{
        font-weight:${t.accentWeight || 600};
      }

      .brand-header{display:flex;width:100%;min-width:0;}
      .brand-header--intro{
        flex-direction:column;
        align-items:flex-start;
        gap:14px;
        margin:0;
      }
      .brand-header--compact{align-items:center;min-height:74px;margin:0;}
      .brand-header-tagline{
        margin:0;
        max-width:430px;
        font-size:17px;
        line-height:1.35;
        font-weight:${t.accentWeight || 600};
        letter-spacing:.005em;
      }
      .slide--dark .brand-header-tagline{color:${c.inverseText};}
      .brand-logo{
        display:block;
        width:auto;
        object-fit:contain;
        object-position:left center;
        flex:none;
      }
      .brand-logo--medium{height:72px;}
      .brand-logo--large{height:90px;}
      .slide--dark .brand-logo{
        border-radius:2px;
        box-shadow:0 0 0 2px rgba(255,255,255,.42),0 10px 28px rgba(0,0,0,.18);
      }

      .brand-footer{
        display:flex;
        align-items:baseline;
        justify-content:space-between;
        gap:24px;
        width:100%;
        min-width:0;
        padding-top:18px;
        border-top:4px solid currentColor;
        font-size:13px;
        line-height:1.25;
        font-weight:700;
        letter-spacing:.01em;
      }
      .slide--light .brand-footer{color:${c.primary};border-top-color:${c.primary || "#520000"};}
      .slide--dark .brand-footer{color:rgba(255,255,255,.8);border-top-color:${c.inverseText || "#FFFFFF"};}
      .footer-contact-group{display:flex;align-items:baseline;flex-wrap:nowrap;gap:0;min-width:0;}
      .footer-contact{color:inherit;text-decoration:none;white-space:nowrap;text-transform:uppercase;}
      .footer-contact::after{content:"↗";display:inline-block;margin-left:5px;font-size:.82em;opacity:.75;}
      .footer-separator{display:inline-block;padding:0 15px;opacity:.48;}
      .footer-email-text{white-space:nowrap;font-weight:500;text-transform:none;}
      .footer-slide-number{flex:none;min-width:28px;text-align:right;font-weight:500;font-variant-numeric:tabular-nums;}

      .hero-image-layout .layout-shell{
        display:grid;
        grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);
        gap:${s.xl || "52px"};
        align-items:stretch;
      }
      .hero-image-layout .content-column{
        display:grid;
        grid-template-rows:auto minmax(0,1fr) auto;
        gap:20px;
        height:100%;
        min-width:0;
      }
      .hero-image-layout .hero-copy-main{
        display:flex;
        flex-direction:column;
        justify-content:center;
        align-items:flex-start;
        gap:${s.lg || "32px"};
        min-width:0;
        padding:4px 0 12px;
      }
      .hero-image-layout .accent--bottom{margin-top:0;}
      .hero-image-layout .title--high{line-height:1.04;max-width:500px;}
      .hero-image-layout .paragraph{line-height:1.4;max-width:455px;}
      .hero-image-layout .media-column{height:100%;min-width:0;display:flex;align-items:center;}
      .hero-image-layout .hero-media{
        width:100%;
        height:82%;
        min-height:760px;
        overflow:hidden;
        border-radius:${r.lg || "28px"};
        box-shadow:0 28px 70px rgba(35,0,0,.24);
      }

      .editorial-layout .layout-shell,
      .statement-layout .layout-shell{
        display:grid;
        grid-template-rows:auto minmax(0,1fr) auto;
        gap:22px;
      }
      .editorial-layout .editorial-main{
        display:grid;
        grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);
        gap:${s.xl || "52px"};
        align-items:center;
        min-height:0;
      }
      .editorial-layout .editorial-copy{display:flex;flex-direction:column;gap:${s.lg || "32px"};min-width:0;}
      .editorial-layout .editorial-media{
        height:670px;
        overflow:hidden;
        border-radius:${r.md || "24px"};
        box-shadow:0 24px 60px rgba(35,0,0,.16);
      }
      .editorial-layout .title--high{line-height:1.04;}

      .statement-layout .statement-main{
        display:flex;
        flex-direction:column;
        justify-content:center;
        align-items:flex-start;
        gap:${s.xl || "52px"};
        max-width:930px;
        padding:0 0 18px;
      }
      .statement-layout .title--display{line-height:1.05;max-width:930px;}
      .statement-layout .paragraph{max-width:700px;}
      .statement-layout .accent--bottom{margin-top:0;}
      .statement-layout[data-slide-role="cta"] .statement-main{justify-content:center;padding:0 0 18px;}

      .image{display:block;width:100%;height:100%;object-fit:cover;}
      .image--rounded{border-radius:${r.md || "24px"};}
      .image--masked{border-radius:${r.lg || "28px"};}
      .accent{
        display:block;
        background:${c.primary || "#520000"};
        flex:none;
      }
      .slide--dark .accent{
        background:${c.inverseText || "#FFFFFF"};
      }
      .accent--line{
        width:170px;
        height:8px;
        border-radius:999px;
      }
      .accent--block,
      .accent--circle{
        display:none;
      }
      .accent--bottom{margin-top:auto;}
    `;
  }
};
