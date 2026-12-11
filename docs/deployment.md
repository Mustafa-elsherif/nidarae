# Static deployment

Node builds a static directory with six browser assets, the MIT notice and a Cloudflare Pages headers file. There are no functions, credentials, server-side models or databases. Search has no remote cold start. Browsers download the library with the application. Repeated visits revalidate by downloading again under the current no-store policy.

Cloudflare Pages Direct Upload supports the supplied headers. The package is well below the [Pages limits](https://developers.cloudflare.com/pages/platform/limits/) of 25 MiB per asset and 500 builds per month on the free plan. GitHub Pages could serve the static code but would need a separate solution for response headers. Direct Upload keeps research history out of deployment.

## Local release checks

Use a clean checkout and follow the README. Check that `dist/` contains only the allowlisted files from `build.js`. Use `npm start` to test the header policy on loopback. The Node server is only for local verification.

## Publishing with authorization

Use a verified free Cloudflare account and a reviewed Wrangler installation. Check project availability and account ownership before creating a [Direct Upload project](https://developers.cloudflare.com/pages/get-started/direct-upload/). Skip creation on subsequent deployments.

```sh
wrangler whoami
wrangler pages project create nidarae --production-branch main
wrangler pages deploy dist --project-name nidarae --branch main
```

Inspect the URL returned by Wrangler. Check HTTPS, headers from `web/_headers`, page and module response codes, all three languages, normal and urgent routes, source destinations and absence of question requests. Publish the website link only after verification. Redeploy the previously verified static archive if a regression occurs. Keep prior deployments until the replacement is confirmed.
