class Component {
  constructor({ id, type, version = "1.0", props = {}, children = [] }) {
    this.id = id;
    this.type = type;
    this.version = version;
    this.props = props;
    this.children = children;
  }
}
module.exports = { Component };
