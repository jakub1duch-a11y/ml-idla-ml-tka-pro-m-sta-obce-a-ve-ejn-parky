# Canva MCP, CLI and REST API — MLŽIDLA / HolmTec

## Development setup

This repository configures the official remote Canva MCP and separate Canva Dev MCP for compatible clients. The remote endpoint is https://api.canva.com/connect/v1/mcp (Streamable HTTP); the dev server uses the official pinned CLI package. Use Node 24 and npm 11. No credential or personal content belongs in this public repository.

```sh
npm install -g @canva/cli@2.20.0
canva --version
canva login --profile work
canva api get /v1/users/me --profile work
canva api describe exports create
```

Authorize only the intended business Canva account. The CLI login and remote MCP authorization are separate. For custom remote MCP clients, register a Canva developer app and OAuth redirect URLs per official docs. Do not publish tokens or client secrets; use encrypted server-side credential storage.

## Offer workflow

1. Validate original BT, CN, customer and current approved price, product MASTER and both approved visualizations.
2. Discover the appropriate Brand Template and fetch its dataset. Empty or incompatible dataset blocks automated autofill.
3. Create a new working design rather than editing the master. Map only explicitly verified field types.
4. Check visual geometry, branding, technical data, price and PDF pages.
5. Export PDF via Canva REST API or supported MCP export capability. Poll export job, download privately before temporary links expire.
6. Make / Base44 server-side workflow archives a verified PDF to the correct BT record and prepares a Gmail draft. Never send automatically; confirm Gmail SENT separately.
7. Idempotency key: original BT + CN revision + template version. Keep private customer data out of GitHub, logs and public site.

The installed ChatGPT Canva connector is independent of the app's runtime OAuth. The latest read-only template dataset checks returned empty objects for the three product-offer templates tested; automatic autofill remains blocked until fields are configured and verified. No production CRM writes, PDF exports or emails are enabled by this configuration.

## Official references
- https://www.canva.dev/docs/apps/canva-cli/
- https://www.canva.dev/docs/apps/mcp/
- https://www.canva.dev/docs/apps/mcp/access/
- https://www.canva.dev/docs/apps/rest-apis/reference/

The GitHub Actions check installs the CLI and verifies tooling only. It never authenticates or deploys customer data.
