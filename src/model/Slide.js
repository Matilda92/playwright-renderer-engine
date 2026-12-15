class Slide {
  constructor({
    id,
    role = "content",
    layout,
    background = {},
    branding = {},
    composition = {},
    components = [],
    metadata = {}
  }) {
    this.id = id;
    this.role = role;
    this.layout = layout;
    this.background = background;
    this.branding = branding;
    this.composition = composition;
    this.components = components;
    this.metadata = metadata;
  }
}

module.exports = { Slide };
