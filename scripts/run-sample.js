const fs = require("fs");
const { run } = require("../src/server");
const payload = JSON.parse(fs.readFileSync("examples/payload.json", "utf8"));
run(payload, "job-demo-001")
  .then((result) => {
    console.log(JSON.stringify({
      state: result.document.state,
      manifest: result.document.manifest,
      errors: result.document.errors
    }, null, 2));
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
