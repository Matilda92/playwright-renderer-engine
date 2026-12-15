const { serializeNode } = require("../tree/TreeSerializer");

function serializeHtml(document) {
  const width = document.viewport?.width || 1080;
  const height = document.viewport?.height || 1080;

  const printCSS = `
    @page {
      size: ${width}px ${height}px;
      margin: 0;
    }

    @media print {
      html,
      body {
        margin: 0 !important;
        padding: 0 !important;
        width: ${width}px !important;
        min-width: ${width}px !important;
        background: transparent !important;
      }

      .carousel {
        display: block !important;
        width: ${width}px !important;
        margin: 0 !important;
        padding: 0 !important;
      }

      .slide {
        display: block !important;
        width: ${width}px !important;
        height: ${height}px !important;
        min-width: ${width}px !important;
        min-height: ${height}px !important;
        max-width: ${width}px !important;
        max-height: ${height}px !important;

        margin: 0 !important;

        break-before: auto;
        break-after: page;
        break-inside: avoid;

        page-break-before: auto;
        page-break-after: always;
        page-break-inside: avoid;

        overflow: hidden !important;
      }

      .slide:last-child {
        break-after: auto;
        page-break-after: auto;
      }
    }
  `;

  return [
    "<!doctype html>",
    "<html>",
    "<head>",
    '<meta charset="utf-8">',
    `<meta name="viewport" content="width=${width}, initial-scale=1.0">`,
    "<style>",
    document.theme?.css || "",
    printCSS,
    "</style>",
    "</head>",
    "<body>",
    serializeNode(document.renderTree?.root),
    "</body>",
    "</html>"
  ].join("");
}

module.exports = { serializeHtml };
