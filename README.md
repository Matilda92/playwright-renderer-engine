# Playwright Renderer

![Version](https://img.shields.io/badge/version-1.10.0-blue)
![Node](https://img.shields.io/badge/Node.js-CommonJS-green)
![Playwright](https://img.shields.io/badge/Browser-Playwright-45ba4b)
![License](https://img.shields.io/badge/license-Proprietary-lightgrey)

Playwright Renderer is an automation-first rendering engine that transforms structured JSON into HTML documents, PNG slide images, PDFs and rendering metadata.

It is designed to operate as the rendering layer within larger content automation systems, separating document rendering from content generation, storage and publishing.

**A structured document. Multiple output formats.**

The engine uses a staged processing pipeline, a registry-based architecture and browser-based rendering to turn declarative content into reusable visual assets. Its HTTP interface makes it possible to integrate rendering into external applications and automated workflows.

## Project Overview

| Item | Value |
|---|---|
| Version | `1.10.0` |
| Runtime | Node.js |
| Language | JavaScript (CommonJS) |
| HTTP layer | Express |
| Browser rendering | Playwright / Chromium |
| PDF conversion | Gotenberg |
| Default API port | `3005` |
| Input | Structured JSON |
| Outputs | HTML, PNG, PDF and metadata |

This repository is a portfolio-oriented release of the rendering engine. It presents selected application source, registry modules and generic examples without including private deployment configuration, internal dashboards, historical backups or operational artefacts.

## Design Principles

- **Separation of concerns:** rendering is independent of upstream content generation and downstream publishing.
- **Registry-driven extensibility:** components, layouts, themes and output handlers are loaded through dedicated registries.
- **Structured input over imperative rendering:** payloads describe what should be rendered rather than prescribing browser operations.
- **One document, multiple outputs:** a common document model feeds multiple rendering and export paths.
- **Predictable pipelines:** document processing is divided into explicit stages.
- **Reusable rendering logic:** document models, render trees and serializers separate content structure from HTML generation.
- **Temporary artifact handling:** generated assets are managed separately from rendering logic.
- **Maintainability before optimization:** the architecture favors clear boundaries and replaceable services.

## System Architecture

The renderer accepts a structured request, processes it through a sequence of pipeline stages, and produces one or more output artifacts.

```mermaid
flowchart TD
    Client[Client / Automation Workflow] --> API[Express API]
    API --> Pipeline[Pipeline Runner]
    Pipeline --> Validation[Validation Stages]
    Validation --> Theme[Theme Resolution]
    Theme --> Document[Document Construction]
    Document --> Tree[Render Tree Builder]
    Tree --> Serializer[HTML Serializer]
    Serializer --> HTML[Serialized HTML]
    HTML --> Browser[Playwright / Chromium]
    Browser --> PNG[PNG Slide Output]
    HTML --> Gotenberg[Gotenberg PDF Service]
    Gotenberg --> PDF[PDF Output]
    PNG --> Assets[Asset Management]
    PDF --> Assets
    HTML --> Assets
    Assets --> Metadata[Metadata Manifest]
    Assets --> Cleanup[Cleanup Service]

### Request Lifecycle

1. A client submits a structured JSON payload.
2. The API accepts the request and passes it to the rendering pipeline.
3. Validation stages check the payload structure, normalize its contents and evaluate business rules.
4. Theme and registry information are resolved.
5. The document model is constructed and converted into a render tree.
6. The HTML serializer generates the document markup.
7. Playwright renders browser-based outputs, while Gotenberg handles PDF conversion.
8. Generated artifacts and rendering metadata are collected and made available to the caller.
9. The cleanup service manages eligible temporary artifacts.

### Pipeline Stages

| Stage | Responsibility |
|---|---|
| Schema validation | Checks the expected payload structure. |
| Payload normalization | Normalizes supported input values and structures. |
| Business validation | Evaluates document and content rules. |
| Theme resolution | Resolves the selected theme. |
| Document construction | Builds the internal document model. |
| Tree construction | Converts the document model into a render tree. |
| HTML serialization | Produces the HTML representation. |
| Output rendering | Generates the requested output formats. |
| Artifact export | Collects generated files and metadata. |
| Runtime validation | Updates the document's processing state. |

The pipeline separates document preparation from browser rendering and output conversion. This makes individual stages easier to inspect, maintain and extend.

## Registry Architecture

The renderer uses a registry-based design to keep document elements and output formats modular.

The registry organizes the following module types:

| Registry | Purpose |
|---|---|
| Components | Defines reusable document elements. |
| Layouts | Defines document and slide arrangements. |
| Themes | Provides visual styling and presentation rules. |
| Outputs | Defines supported output handlers. |

Modules are discovered and loaded from their respective registry directories. This allows supported elements and rendering options to be extended without placing all rendering logic in a single module.

### Current Registry Inventory

The selected release contains:

| Module type | Included modules |
|---|---:|
| Components | 7 |
| Layouts | 4 |
| Themes | 2 |
| Output handlers | 2 |

### Document and Rendering Model

The rendering process separates content structure from its final visual representation.

- **Document model:** represents the structured document and its content.
- **Render tree:** translates document structures into a hierarchy suitable for serialization.
- **HTML serializer:** converts the render tree into HTML and incorporates theme and print styling.
- **Browser renderer:** uses Playwright and Chromium to render browser-based outputs.
- **PDF conversion:** delegates PDF generation to the configured Gotenberg service.
- **Asset management:** handles generated artifacts and their associated metadata.

This separation provides a foundation for supporting multiple output formats while keeping the underlying document representation consistent.

## Installation

### Requirements

- Node.js and npm.
- Playwright with Chromium installed.
- A running Gotenberg service for PDF generation.
- A compatible environment for running the Express API.

### Install Dependencies

Install project dependencies from the release directory:

`npm install`

Install the Playwright Chromium browser:

`npx playwright install chromium`

### Configure the Environment

Use `.env.example` as a reference for deployment configuration.

The application does not automatically load `.env` files. Supply environment variables through the shell, container or process manager.

Review service URLs and the port before starting the application.

### Start the API

Start the service with:

`npm start`

The default API port is `3005`.

### Run the Sample

Execute the included example with:

`npm run run-sample`

The sample runs the example payload through the rendering pipeline and prints the resulting document state, artifact manifest and reported errors.

## Configuration

The release includes an `.env.example` file documenting the main service settings:

| Variable | Example |
|---|---|
| `PORT` | `3005` |
| `PUBLIC_BASE_URL` | `http://localhost:3005` |
| `GOTENBERG_URL` | `http://localhost:3000` |
| `CLEANUP_MINUTES` | `10` |

These are example values, not production credentials or deployment settings.

## API Reference

The Express API exposes an HTTP interface for submitting rendering requests and checking service health.

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/health` | Checks API availability. |
| `POST` | `/render` | Submits a document for rendering. |

### Health Check

Use `GET /health` to check whether the API is responding.

### Render Request

Submit a JSON document to `POST /render` with the required payload structure and supported rendering options.

The API uses JSON request bodies and applies a request-size limit. Rendering errors are returned through the HTTP response.

### Request Contract

The example payloads in the `examples/` directory demonstrate the expected document structure, including document version, theme, layout and slide content.

Supported payload fields and component types are determined by the implementation and the registered modules included in this release.

## Supported Content Model

The renderer builds documents from structured content rather than requiring callers to construct HTML directly.

### Components

Registered components represent reusable content elements. The included examples demonstrate titles, paragraphs and images.

### Layouts

Layouts define how document content is arranged. The selected release includes multiple layout modules that can be inspected in `src/registry/layouts/`.

### Themes

Themes provide visual styling and presentation rules. Available theme modules are located in `src/registry/themes/`.

### Output Formats

The release includes output handlers for browser-based image rendering and PDF generation. HTML is produced through the serialization layer.

## Examples

Two generic example payloads are included:

| File | Description |
|---|---|
| `examples/payload.json` | A single-slide rendering example. |
| `examples/payload-multi.json` | A multi-slide rendering example. |

The examples use generic content and external placeholder images. Replace those image references with accessible assets when adapting the payloads.

The sample runner in `scripts/run-sample.js` demonstrates how to invoke the rendering pipeline using the included example.

## Core Services

The application is organized into focused modules that support the rendering lifecycle:

- `src/api.js` — Express API entry point and HTTP routes.
- `src/server.js` — Application service initialization and pipeline execution.
- `src/pipeline/` — Document processing stages and orchestration.
- `src/model/` — Document model definitions and operations.
- `src/tree/` — Render tree construction and serialization support.
- `src/serializers/` — HTML serialization.
- `src/renderers/` — Browser-based rendering.
- `src/registry/` — Components, layouts, themes and output handlers.
- `src/assets/` — Generated asset management.
- `src/services/` — Supporting application services.
- `src/storage/` — Storage-related modules.
- `src/config/` — Runtime configuration.
- `src/validators/` — Payload and processing validation.
- `src/utils/` — Shared utilities.

## Repository Structure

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

## Testing

The release includes a sample runner for exercising the rendering pipeline:

`npm run run-sample`

JavaScript source files can be checked for syntax errors with:

`node --check path/to/file.js`

A dedicated automated test suite is not included in this public release. The sample runner is an execution example, not a replacement for automated regression testing.

## Deployment and Security Considerations

- Run the API behind an appropriately configured reverse proxy when exposing it beyond a trusted environment.
- The current API does not provide built-in authentication or rate limiting.
- The default listener binds to all network interfaces unless configured otherwise.
- Review the Playwright Chromium launch configuration and its sandbox settings before deployment.
- Keep service URLs and environment-specific configuration outside committed source files.
- Restrict access to generated files and temporary output directories.
- Ensure the Gotenberg service is reachable from the rendering application.
- External image URLs require network access from the rendering environment.
- Configure cleanup and storage retention according to the deployment environment.

The included configuration and examples are starting points. They should be reviewed before production use.

## Scope and Limitations

This repository contains a selected release of the rendering engine intended for technical review and portfolio demonstration.

The following capabilities are outside the scope of this release:

- A built-in authentication and authorization system.
- Built-in API rate limiting.
- A comprehensive automated regression test suite.
- A complete frontend management dashboard.
- Automatic loading of `.env` files.
- Guaranteed access to external image resources.

The runtime validation stage updates document processing state; it does not constitute independent visual verification of rendered output.

Payload validation is implemented through the included validation stages and should not be treated as a comprehensive external schema or security validation system.

## Potential Areas for Further Development

- Expanded automated tests and regression coverage.
- More configurable output handlers and rendering options.
- Stronger request validation and API security controls.
- Improved observability and rendering diagnostics.
- Additional layout, component and theme modules.
- More extensive documentation and integration examples.

These are possible future directions, not claims about functionality already implemented.

## License and Usage

Copyright © 2026. All rights reserved.

This repository is provided for viewing and technical evaluation. No open-source license is granted, and no permission to redistribute, modify or commercially reuse this code is implied.

Third-party dependencies remain subject to their respective licenses.

## Acknowledgement

The project demonstrates an approach to structured document rendering, modular application architecture and browser-based automation.

