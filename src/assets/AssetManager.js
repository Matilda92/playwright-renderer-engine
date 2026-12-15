class AssetManager {
  constructor(storage, config) {
    this.storage = storage;
    this.config = config;
    this.manifestData = {
      slides: [],
      pdf: "",
      thumbnail: "",
      html: "",
      metadata: "",
      artifacts: []
    };
  }

  async saveSlide(index, buffer) {
    const filename = `slide-${index + 1}.png`;
    await this.storage.save(filename, buffer, null);

    const url = this.urlOf(filename);

    const artifact = {
      kind: "image",
      role: "slide",
      format: "png",
      filename,
      url,
      slideIndex: index
    };

    this.manifestData.slides[index] = url;
    this.manifestData.artifacts.push(artifact);
  }

  async savePDF(buffer) {
    const filename = "carousel.pdf";
    await this.storage.save(filename, buffer, null);

    const url = this.urlOf(filename);

    this.manifestData.pdf = url;
    this.manifestData.artifacts.push({
      kind: "pdf",
      role: "document",
      format: "pdf",
      filename,
      url
    });
  }

  async saveHTML(html) {
    const filename = "carousel.html";
    await this.storage.save(filename, html, "utf8");

    const url = this.urlOf(filename);

    this.manifestData.html = url;
    this.manifestData.artifacts.push({
      kind: "html",
      role: "source",
      format: "html",
      filename,
      url
    });
  }

  async saveMetadata(metadata) {
    const filename = "metadata.json";
    const url = this.urlOf(filename);

    this.manifestData.metadata = url;

    const finalMetadata = {
      ...metadata,
      metadata: url,
      artifacts: [
        ...this.manifestData.artifacts,
        {
          kind: "metadata",
          role: "manifest",
          format: "json",
          filename,
          url
        }
      ]
    };

    await this.storage.save(
      filename,
      JSON.stringify(finalMetadata, null, 2),
      "utf8"
    );

    this.manifestData.artifacts.push({
      kind: "metadata",
      role: "manifest",
      format: "json",
      filename,
      url
    });
  }

  urlOf(filename) {
    return `${this.config.renderer.publicBaseUrl}/images/${this.storage.jobId}/${filename}`;
  }

  manifest() {
    return {
      slides: this.manifestData.slides,
      pdf: this.manifestData.pdf,
      thumbnail: this.manifestData.thumbnail,
      html: this.manifestData.html,
      metadata: this.manifestData.metadata,
      artifacts: this.manifestData.artifacts
    };
  }
}

module.exports = { AssetManager };
