async function cleanup(context) {
  context.document.transition("completed");
}
module.exports = { cleanup };
