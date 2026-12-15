async function validateAssets(context) {
  for (const slide of context.document.slides) {
    for (const component of slide.components) {
      const plugin = context.services.registry.components[component.type];
      if (!plugin) {
        context.document.errors.push(`Unsupported component: ${component.type}`);
        continue;
      }
      if (plugin.validate) {
        const errors = plugin.validate(component, context) || [];
        context.document.errors.push(...errors);
      }
    }
  }
}
module.exports = { validateAssets };
