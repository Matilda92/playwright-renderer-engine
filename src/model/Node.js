class Node {
  constructor(type, props = {}, children = []) {
    this.type = type;
    this.props = props;
    this.children = children;
  }
}
module.exports = { Node };
