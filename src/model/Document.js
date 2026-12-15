class Document {
  constructor() {
    this.id = "";
    this.version = "";

    this.viewport = {
      width: 1080,
      height: 1080
    };

    this.document = {};
    this.brand = {};
    this.design = {};
    this.outputs = {};

    this.theme = null;

    // Retained as the legacy/default document layout.
    this.layout = null;

    this.slides = [];
    this.renderTree = null;
    this.html = "";
    this.tokens = {};
    this.metadata = {};
    this.state = "pending";
    this.errors = [];
    this.warnings = [];
    this.diagnostics = [];
    this.events = [];
    this.manifest = {};
    this.hashes = {};
    this.artifacts = [];
  }

  transition(nextState) {
    const from = this.state;
    this.state = nextState;

    this.events.push({
      type: "document.transitioned",
      from,
      to: nextState,
      at: new Date().toISOString()
    });
  }
}

module.exports = { Document };
