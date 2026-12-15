const { serializeHtml } = require("../../serializers/HtmlSerializer");

async function renderDocument(context) {
  context.document.html = serializeHtml(context.document);
  await context.services.assets.saveHTML(context.document.html);
  context.document.transition("html_serialized");
}

module.exports = { renderDocument };
