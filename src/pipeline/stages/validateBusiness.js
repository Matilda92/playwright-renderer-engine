async function validateBusiness(context) {
  context.document =
    context.document || {
      errors: [],
      warnings: [],
      state: "pending",
      transition() {}
    };

  const registry = context.services.registry;
  const payload = context.payload;

  if (!payload.slides.length) {
    context.document.errors.push(
      "Empty carousel."
    );
  }

  if (!registry.themes[payload.theme]) {
    context.document.errors.push(
      `Unsupported theme: ${payload.theme}`
    );
  }

  for (const [slideIndex, slide] of payload.slides.entries()) {
    const layoutId =
      slide.layout ||
      payload.design.defaultLayout ||
      payload.layout;

    if (!registry.layouts[layoutId]) {
      context.document.errors.push(
        `Unsupported layout "${layoutId}" on slides[${slideIndex}].`
      );
    }

    for (const [
      componentIndex,
      component
    ] of slide.components.entries()) {
      if (!component.type) {
        context.document.errors.push(
          `Missing component type at slides[${slideIndex}].components[${componentIndex}].`
        );
        continue;
      }

      if (!registry.components[component.type]) {
        context.document.errors.push(
          `Unsupported component "${component.type}" at slides[${slideIndex}].components[${componentIndex}].`
        );
      }
    }
  }

  if (context.document.errors.length) {
    throw new Error(
      context.document.errors.join(" ")
    );
  }
}

module.exports = { validateBusiness };
