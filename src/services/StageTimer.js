class StageTimer {
  start(name) { return { name, startedAt: Date.now() }; }
  end(timer) { return { name: timer.name, durationMs: Date.now() - timer.startedAt }; }
}
module.exports = { StageTimer };
