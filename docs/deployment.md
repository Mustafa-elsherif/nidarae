# Production deployment

[Open Nidarae](https://mustafa-elsherif.github.io/nidarae/) on GitHub Pages. The site uses a project path. Leave relative asset paths intact. Only the contents of `dist/` are published.

The [Quality workflow](../.github/workflows/quality.yml) checks pushes and pull requests. To publish, run it manually on main. A successful verification job uploads the Pages artifact. Only the deployment job has Pages write and identity-token permissions. See [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) for the size and bandwidth budget. At about 151 MB per uncached model download, bandwidth can be a constraint.

The public site uses HTTPS with HSTS. The HTML sets a content security policy and suppresses referrers. GitHub Pages does not apply the optional Cloudflare `_headers` file. Do not assume response-level framing protection, a worker CSP, permissions policy, MIME sniffing protection or no-store on this host. The tested HTML response advertised a ten-minute cache lifetime.

The 118,308,185-byte ONNX file is split into six parts. The largest is 20 MiB. The worker verifies each against a SHA-256 manifest. Low-memory phones may fail to initialize the model. Keyword search remains available.

## Local release checks

Use a clean checkout and follow the README. Check that `dist/` contains only the allowlisted files from `build.js`. Use `npm start` to test the header policy on loopback. The Node server is only for local verification.

After deployment, check HTTPS, locale switching, model initialization, clarification, source links, emergency routing and absence of question data in network requests.

## Alternative hosting with Cloudflare Pages

Direct Upload supports the supplied headers. Each file fits the [25 MiB asset limit](https://developers.cloudflare.com/pages/platform/limits/). Preserve `_headers`, including the [worker override](https://developers.cloudflare.com/pages/configuration/headers/). Serve .mjs as JavaScript and .wasm as application/wasm. Only the dedicated worker needs same-origin downloads and WebAssembly compilation. The loopback server tests these header rules.

Use a verified free Cloudflare account and a reviewed Wrangler installation. Check project availability and account ownership before creating a [Direct Upload project](https://developers.cloudflare.com/pages/get-started/direct-upload/). Skip creation on subsequent deployments.

```sh
wrangler whoami
wrangler pages project create nidarae --production-branch main
wrangler pages deploy dist --project-name nidarae --branch main
```

Inspect the URL returned by Wrangler. Check HTTPS, headers from `web/_headers`, page and module response codes, all three languages, normal and urgent routes, source destinations and absence of question requests. Publish the website link only after verification. Redeploy the previously verified static archive if a regression occurs. Keep prior deployments until the replacement is confirmed.
