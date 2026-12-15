async function saveArtifact(context, artifact) {
  if (!artifact) return;

  if (artifact.kind === "image") {
    if (artifact.role === "slide") {
      const slideIndex = Number.isInteger(artifact.slideIndex)
        ? artifact.slideIndex
        : 0;

      await context.services.assets.saveSlide(slideIndex, artifact.content);
    } else {
      await context.services.assets.storage.save(
        artifact.filename,
        artifact.content,
        artifact.encoding ?? null
      );
    }
  } else if (artifact.kind === "pdf") {
    await context.services.assets.savePDF(artifact.content);
  } else if (artifact.filename) {
    await context.services.assets.storage.save(
      artifact.filename,
      artifact.content,
      artifact.encoding ?? null
    );
  }

  context.document.artifacts.push({
    kind: artifact.kind,
    role: artifact.role || "",
    format: artifact.format || "",
    slideIndex: Number.isInteger(artifact.slideIndex)
      ? artifact.slideIndex
      : null,
    filename: artifact.filename || artifact.file || "",
    url:
      artifact.filename || artifact.file
        ? context.services.assets.urlOf(artifact.filename || artifact.file)
        : ""
  });

  console.log(
    `Exported: ${artifact.kind}/${artifact.role || "n/a"} -> ${
      artifact.filename || artifact.file || ""
    }`
  );
}

async function exportOutputs(context) {
  for (const output of context.services.registry.outputs) {
    if (output.supports && !(await output.supports(context))) continue;

    const result = await output.run(context);
    const artifacts = Array.isArray(result) ? result : [result];

    for (const artifact of artifacts) {
      await saveArtifact(context, artifact);
    }
  }

  context.document.transition("exported");
}

module.exports = { exportOutputs };
