const esc = (v) => String(v ?? "")
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&#39;");
function serializeNode(node) {
  if (!node) return "";
  const type = node.type || "div";
  const props = node.props || {};
  const children = Array.isArray(node.children) ? node.children.map(serializeNode).join("") : "";
  const cls = props.className ? ` class="${esc(props.className)}"` : "";
  const style = props.style ? ` style="${esc(props.style)}"` : "";
  const attrs = Object.entries(props)
    .filter(([k]) => !["className", "style", "text"].includes(k))
    .map(([k, v]) => ` ${k}="${esc(v)}"`).join("");
  const selfClosing = new Set(["img", "br", "hr", "meta", "link", "input"]);
  if (selfClosing.has(type)) return `<${type}${cls}${style}${attrs} />`;
  return `<${type}${cls}${style}${attrs}>${esc(props.text || "")}${children}</${type}>`;
}
module.exports = { serializeNode };
