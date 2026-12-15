const fs = require("fs");
const path = require("path");
function loadDir(dir) {
  const out = {};
  if (!fs.existsSync(dir)) return out;
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith(".js")) continue;
    const mod = require(path.join(dir, file));
    out[mod.id || path.basename(file, ".js")] = mod;
  }
  return out;
}
async function loadRegistry(config, logger) {
  const base = path.join(process.cwd(), "src", "registry");
  const components = loadDir(path.join(base, "components"));
  const layouts = loadDir(path.join(base, "layouts"));
  const outputs = Object.values(loadDir(path.join(base, "outputs")));
  const themes = loadDir(path.join(base, "themes"));
  logger.info("registry.loaded", {
    components: Object.keys(components).length,
    layouts: Object.keys(layouts).length,
    outputs: outputs.length,
    themes: Object.keys(themes).length
  });
  return { components, layouts, outputs, themes };
}
module.exports = { loadRegistry };
