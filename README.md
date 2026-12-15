# Playwright Renderer

![Version](https://img.shields.io/badge/version-1.10.0-blue)
![Runtime](https://img.shields.io/badge/Node.js-CommonJS-green)
![Browser](https://img.shields.io/badge/rendering-Playwright%20%2F%20Chromium-45ba4b)
![License](https://img.shields.io/badge/license-Proprietary-lightgrey)

**A rendering engine, not just a template endpoint.**

Playwright Renderer turns structured JSON into a document, then carries that document through a staged pipeline of validation, registry-driven composition, HTML serialization, browser rendering and output export. The result is more than a rendered page: callers receive a job state and a manifest that identifies the generated files.

Its architecture separates content input from document composition and rendering infrastructure. Components, layouts, themes and output handlers are loaded as registry modules, while Playwright/Chromium and Gotenberg handle browser-based image rendering and PDF conversion. This makes the engine suitable as a rendering layer inside larger content-automation systems, without coupling it to upstream content generation or downstream publishing.

> This repository is a selected, portfolio-oriented release. It includes application source, registry modules and generic examples while excluding private deployment configuration, internal dashboards, historical backups and operational artefacts.

## Project overview

| Area | Implementation |
|---|---|
| Release | `1.10.0` |
| Runtime | Node.js |
| Language | JavaScript (CommonJS) |
| HTTP layer | Express |
| Browser rendering | Playwright / Chromium |
| PDF conversion | Gotenberg |
| Default API port | `3005` |
| Input | Structured JSON |
| Outputs | HTML, PNG, PDF and metadata |

## Capabilities

- Registry-driven components, layouts, themes and output handlers.
- Declarative JSON input and an internal document model.
- Staged payload processing and validation.
- Render-tree construction and HTML serialization.
- Browser-based PNG rendering with Playwright and Chromium.
- PDF conversion through Gotenberg.
- Artifact collection and metadata manifest generation.
- Temporary output storage and scheduled cleanup.

## Architecture

A request moves through document preparation before it is rendered and exported. The API, pipeline, rendering services and artifact management have distinct responsibilities.

```mermaid
flowchart TD
    Client[Client / Automation] --> API[Express API]
    API --> Pipeline[Pipeline Runner]
    Pipeline --> Validation[Validation and Normalization]
    Validation --> Theme[Theme Resolution]
    Theme --> Model[Document Model]
    Model --> Tree[Render Tree]
    Tree --> HTML[HTML Serializer]
    HTML --> Browser[Playwright / Chromium]
    HTML --> PDF[Gotenberg PDF Service]
    Browser --> PNG[PNG Slides]
    PNG --> Assets[Asset Manager]
    PDF --> Assets
    HTML --> Assets
    Assets --> Manifest[Metadata Manifest]
    Assets --> Cleanup[Cleanup Service]
```

### Request lifecycle

1. A client submits a structured JSON payload to the API.
2. The API assigns a job identifier and invokes the rendering pipeline.
3. The pipeline validates and normalizes the payload, evaluates business rules and resolves the selected theme.
4. The document model is constructed and checked for required assets.
5. The document is converted into a render tree and serialized as HTML.
6. Playwright renders browser-based image output; Gotenberg converts HTML to PDF.
7. Generated artifacts and metadata are collected into the response manifest.
8. The cleanup service schedules eligible temporary output for deletion.

### Pipeline stages

The following sequence reflects the stage order in `src/pipeline/index.js`.

| Order | Stage | Responsibility |
|---:|---|---|
| 1 | Schema validation | Checks the expected payload structure. |
| 2 | Payload normalization | Normalizes supported input values and structures. |
| 3 | Business validation | Evaluates document and content rules. |
| 4 | Theme resolution | Resolves the selected theme. |
| 5 | Document construction | Builds the internal document model. |
| 6 | Asset validation | Checks registered and referenced assets. |
| 7 | Render-tree construction | Builds the hierarchy used for serialization. |
| 8 | Document rendering | Produces the HTML representation and browser-rendered output. |
| 9 | Runtime validation | Updates the document processing state; it is not independent visual verification. |
| 10 | Output export | Collects generated artifacts. |
| 11 | Metadata writing | Writes the output manifest and metadata. |
| 12 | Cleanup | Runs the pipeline cleanup stage; completed jobs also schedule temporary-file cleanup. |

## Registry architecture

The registry loader discovers JavaScript modules from dedicated directories. This keeps reusable document elements and output handlers separate from the pipeline orchestration.

| Registry | Purpose |
|---|---|
| Components | Reusable document elements. |
| Layouts | Document and slide arrangements. |
| Themes | Visual styling and presentation rules. |
| Outputs | Output-format handlers. |

### Included registry inventory

| Module type | Included modules |
|---|---:|
| Components | 7 |
| Layouts | 4 |
| Themes | 2 |
| Output handlers | 2 |

### Document and rendering model

- **Document model** — represents the structured document and its content.
- **Render tree** — converts document structures into a hierarchy suitable for serialization.
- **HTML serializer** — generates HTML and incorporates theme and print styling.
- **Browser renderer** — uses Playwright and Chromium for browser-based rendering.
- **PDF conversion** — delegates PDF generation to the configured Gotenberg service.
- **Asset management** — registers generated files and assembles their metadata.

This separation provides a consistent document representation while allowing rendering and export responsibilities to remain modular.

## Quick start

### Requirements

- Node.js and npm.
- Playwright with Chromium installed.
- A running Gotenberg service for PDF generation.
- A compatible environment for running the Express API.

### Install

Clone the public release and install its dependencies:

```bash
git clone https://github.com/Matilda92/playwright-renderer-engine.git
cd playwright-renderer-engine
npm install
npx playwright install chromium
```

### Configure

Use `.env.example` as a reference for the runtime environment. The application does **not** automatically load `.env` files; provide variables through your shell, container or process manager.

| Variable | Example | Purpose |
|---|---|---|
| `PORT` | `3005` | Express API port. |
| `PUBLIC_BASE_URL` | `http://localhost:3005` | Base URL used when generating asset URLs. |
| `GOTENBERG_URL` | `http://localhost:3000` | Gotenberg service URL. |
| `CLEANUP_MINUTES` | `10` | Temporary asset lifetime in minutes. |

Review the service URLs and network access for your environment before starting the application.

### Start the API

```bash
npm start
```

The API listens on port `3005` by default.

Check that it responds:

```bash
curl -s http://localhost:3005/health
```

Example response:

```json
{
  "success": true,
  "service": "playwright-renderer",
  "status": "up"
}
```

### Run the included sample

```bash
npm run run-sample
```

The sample runner invokes the rendering pipeline with `examples/payload.json` and prints the document state, artifact manifest and reported errors.

## HTTP API

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/health` | Returns API availability. |
| `POST` | `/render` | Submits a JSON document for rendering. |

### Submit a render request

```bash
curl -X POST http://localhost:3005/render \
  -H "Content-Type: application/json" \
  --data @examples/payload.json
```

The API accepts JSON request bodies with a 20 MB body-size limit. A successful response includes a job identifier, processing state and artifact manifest. Rendering errors are returned through the HTTP response.

### Example API response shape

The API returns the manifest directly in the response. The example below documents the response shape for a completed single-slide job with PNG, PDF, HTML and metadata artifacts. It is an illustrative API response, not a captured HTTP response; the observed sample-pipeline output is documented in the runtime verification section below:

```json
{
  "success": true,
  "jobId": "job-1734264000000",
  "state": "completed",
  "manifest": {
    "slides": [
      "http://localhost:3005/images/job-1734264000000/slide-1.png"
    ],
    "pdf": "http://localhost:3005/images/job-1734264000000/carousel.pdf",
    "thumbnail": "",
    "html": "http://localhost:3005/images/job-1734264000000/carousel.html",
    "metadata": "http://localhost:3005/images/job-1734264000000/metadata.json",
    "artifacts": [
      {
        "kind": "html",
        "role": "source",
        "format": "html",
        "filename": "carousel.html",
        "url": "http://localhost:3005/images/job-1734264000000/carousel.html"
      },
      {
        "kind": "image",
        "role": "slide",
        "format": "png",
        "slideIndex": 0,
        "filename": "slide-1.png",
        "url": "http://localhost:3005/images/job-1734264000000/slide-1.png"
      },
      {
        "kind": "pdf",
        "role": "document",
        "format": "pdf",
        "slideIndex": null,
        "filename": "carousel.pdf",
        "url": "http://localhost:3005/images/job-1734264000000/carousel.pdf"
      },
      {
        "kind": "metadata",
        "role": "manifest",
        "format": "json",
        "filename": "metadata.json",
        "url": "http://localhost:3005/images/job-1734264000000/metadata.json"
      }
    ]
  }
}
```

The job identifier and URLs above are placeholders used to explain the HTTP response contract; they are not captured API output. The artifact list and slide URLs vary with the submitted document and enabled output handlers. The `thumbnail` field is currently present in the manifest shape but is empty in the included implementation.

### Payload shape

Payloads are declarative: they describe the content to render rather than the browser operations used to render it.

```json
{
  "version": "1.0",
  "theme": "minimal",
  "layout": "hero",
  "slides": [
    {
      "id": "slide-1",
      "metadata": { "title": "Example document" },
      "components": [
        { "type": "title", "text": "A rendered title" },
        { "type": "paragraph", "text": "A short example paragraph." },
        {
          "type": "image",
          "src": "https://picsum.photos/1200/800",
          "alt": "Example image"
        }
      ]
    }
  ]
}
```

The included examples demonstrate the expected document structure. Supported fields and component types are determined by the implementation and modules registered in this release.

## Examples

| File | Description |
|---|---|
| `examples/payload.json` | Single-slide rendering example. |
| `examples/payload-multi.json` | Multi-slide rendering example. |

The examples use generic content and external placeholder images. Replace image references with assets accessible from the rendering environment when adapting them.

## Output and manifest

A successful render response includes a job identifier, document state and a manifest describing the generated artifacts. Artifact records identify the output kind, role, format, filename and URL where applicable.

Typical artifact categories include:

| Kind | Description |
|---|---|
| `image` | PNG slide output. |
| `pdf` | PDF document output. |
| `html` | Serialized HTML output. |
| `metadata` | Manifest and associated metadata. |

Generated files are stored as temporary job artifacts. Downstream workflows should retrieve any required files before the configured cleanup period expires.

## Core source map

| Path | Responsibility |
|---|---|
| `src/api.js` | Express API entry point and HTTP routes. |
| `src/server.js` | Service initialization and pipeline execution. |
| `src/pipeline/` | Processing stages and orchestration. |
| `src/model/` | Document model definitions and operations. |
| `src/tree/` | Render-tree construction and serialization support. |
| `src/serializers/` | HTML serialization. |
| `src/renderers/` | Browser-based rendering. |
| `src/registry/` | Components, layouts, themes and output handlers. |
| `src/assets/` | Generated asset management. |
| `src/services/` | Supporting application services. |
| `src/storage/` | Storage-related modules. |
| `src/config/` | Runtime configuration. |
| `src/validators/` | Payload and processing validation. |
| `src/utils/` | Shared utilities. |

## Repository structure

```text
playwright-renderer-engine/
├── examples/
├── scripts/
├── src/
│   ├── api.js
│   ├── server.js
│   ├── assets/
│   ├── config/
│   ├── model/
│   ├── pipeline/
│   ├── registry/
│   ├── renderers/
│   ├── serializers/
│   ├── services/
│   ├── storage/
│   ├── tree/
│   ├── utils/
│   └── validators/
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Testing and runtime verification

The public release includes a sample runner:

```bash
npm run run-sample
```

### Observed sample-pipeline run

A GitHub Actions run on Ubuntu 24.04 completed the sample rendering pipeline using Node.js, Playwright/Chromium and a Gotenberg 8 service. The runner reported `state: completed`, an empty `errors` array, and generated the following artifacts for the included `job-demo-001` example:

| Artifact | Observed filename | Result |
|---|---|---|
| HTML | `carousel.html` | Exported |
| PNG slide | `slide-1.png` | Exported |
| PDF | `carousel.pdf` | Exported |
| Metadata | `metadata.json` | Listed in the manifest |

The observed manifest identified these local artifact URLs:

```text
http://localhost:3005/images/job-demo-001/carousel.html
http://localhost:3005/images/job-demo-001/slide-1.png
http://localhost:3005/images/job-demo-001/carousel.pdf
http://localhost:3005/images/job-demo-001/metadata.json
```

[View the GitHub Actions run and its logs](https://github.com/Matilda92/playwright-renderer-engine/actions/runs/49519838578).

**Verification boundary:** the sample pipeline completed and exported the listed outputs, but the overall Actions job ended with exit code 1 after the sample process remained alive until its scheduled cleanup timer completed. Consequently, the subsequent HTTP API startup and `POST /render` verification steps were skipped. This run therefore demonstrates sample-pipeline rendering, not a successful end-to-end HTTP API test. The local URLs above are run-time manifest values from the CI environment; they are not publicly hosted artifacts.

A dedicated automated regression test suite is not included in this release. The sample runner is an execution example, not a substitute for automated regression testing.

Individual JavaScript files can be checked for syntax errors with:

```bash
node --check path/to/file.js
```

## Deployment and security considerations

- The API does not include built-in authentication, authorization or rate limiting.
- The default listener binds to all network interfaces (`0.0.0.0`); restrict network exposure appropriately.
- Place the service behind a suitably configured reverse proxy when exposing it beyond a trusted environment.
- Review the Playwright Chromium launch configuration and sandbox settings for your deployment.
- Keep environment-specific configuration and credentials outside committed source files.
- Restrict access to generated files and temporary output directories.
- Ensure the Gotenberg service is reachable from the renderer.
- External image URLs require network access from the rendering environment.
- Configure cleanup and storage retention to suit your deployment.

The included configuration and examples are starting points and should be reviewed before production use.

## Scope and limitations

This repository is a selected release intended for technical review and portfolio demonstration. It does not include:

- Built-in authentication or authorization.
- Built-in API rate limiting.
- A comprehensive automated regression test suite.
- A frontend management dashboard.
- Automatic loading of `.env` files.
- Guaranteed availability of external image resources.

Payload validation is performed by the included pipeline stages; it should not be treated as a comprehensive external schema or security validation system. Runtime validation updates document processing state and does not independently verify visual correctness.

## Potential areas for further development

- Expanded automated and regression test coverage.
- More configurable output handlers and rendering options.
- Stronger request validation and API security controls.
- Improved observability and rendering diagnostics.
- Additional layouts, components and themes.
- More extensive integration examples and documentation.

These are possible future directions, not claims about functionality already implemented.

## License and usage

Copyright © 2026. All rights reserved.

This repository is provided for viewing and technical evaluation. No open-source license is granted, and no permission to redistribute, modify or commercially reuse this code is implied.

Third-party dependencies remain subject to their respective licenses.
