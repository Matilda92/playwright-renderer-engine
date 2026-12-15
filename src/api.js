const express = require("express");
const path = require("path");
const { run } = require("./server");

const app = express();

app.use(express.json({ limit: "20mb" }));

// Serve generated renderer assets
const outputDirectory = path.resolve(__dirname, "..", "output");
const assetDirectory = path.resolve(__dirname, "..", "assets");

app.use(
  "/images",
  express.static(outputDirectory)
);

app.use(
  "/assets",
  express.static(assetDirectory)
);

app.get("/health", (req, res) => {
  res.json({
    success: true,
    service: "playwright-renderer",
    status: "up"
  });
});

app.post("/render", async (req, res) => {
  try {
    const payload = req.body;
    const jobId = `job-${Date.now()}`;

    const result = await run(payload, jobId);

    res.json({
      success: true,
      jobId,
      state: result.document.state,
      manifest: result.manifest
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      error: err.message,
      stack:
        process.env.NODE_ENV === "development"
          ? err.stack
          : undefined
    });
  }
});

const PORT = process.env.PORT || 3005;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Renderer API listening on ${PORT}`);
});
