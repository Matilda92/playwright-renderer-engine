async function writeMetadata(context) {
  const initialManifest = context.services.assets.manifest();

  await context.services.assets.saveMetadata(initialManifest);

  const finalManifest = context.services.assets.manifest();

  context.document.manifest = finalManifest;
  context.manifest = finalManifest;
  context.document.transition("metadata_written");
}

module.exports = { writeMetadata };
