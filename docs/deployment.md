# Static deployment

Node builds a static directory with the browser guide, inference worker, model assets, license notices and Cloudflare Pages headers. The model and runtime stay on the same origin. The 118,308,185-byte ONNX file is split into six binary parts at build time. The largest is 20 MiB. The worker verifies each part against a SHA-256 manifest before initialization. There are no functions, credentials, server-side models or databases. Search has no remote cold start. Browsers download the library with the application. The no-store policy means that enabling the model again can trigger another download. A low-memory phone may fail to initialize it. Use keyword search on those devices.

Cloudflare Pages Direct Upload supports the supplied headers. Each file fits the [Pages limits](https://developers.cloudflare.com/pages/platform/limits/) of 25 MiB per asset and 500 builds per month on the free plan. GitHub Pages could serve the static code but would need a separate solution for response headers. Direct Upload keeps research history out of deployment.

## Local release checks

Use a clean checkout and follow the README. Check that `dist/` contains only the allowlisted files from `build.js`. Use `npm start` to test the header policy on loopback. The Node server is only for local verification.

Preserve `_headers`, including the [narrower worker override](https://developers.cloudflare.com/pages/configuration/headers/). Serve .mjs as JavaScript and .wasm as application/wasm. The main document disallows fetch connections. Only the dedicated worker needs same-origin downloads and WebAssembly compilation. The loopback server tests equivalent responses. Public edge behavior still requires verification.

## Publishing with authorization

Use a verified free Cloudflare account and a reviewed Wrangler installation. Check project availability and account ownership before creating a [Direct Upload project](https://developers.cloudflare.com/pages/get-started/direct-upload/). Skip creation on subsequent deployments.

```sh
wrangler whoami
wrangler pages project create nidarae --production-branch main
wrangler pages deploy dist --project-name nidarae --branch main
```

Inspect the URL returned by Wrangler. Check HTTPS, headers from `web/_headers`, page and module response codes, all three languages, normal and urgent routes, source destinations and absence of question requests. Publish the website link only after verification. Redeploy the previously verified static archive if a regression occurs. Keep prior deployments until the replacement is confirmed.
