# Meimen website

The public site for Meimen (meimenind.com). A single static page with English and Chinese views.

- `public/index.html`: the whole site, including the ROI calculator on the Chinese view.
- `public/logo.png`: the Meimen wordmark.
- `wrangler.jsonc`: tells Cloudflare to serve the `public` folder.

There is no build step. A push to `main` publishes the site through Cloudflare.

Each push to `main` redeploys meimenind.com through Cloudflare Workers Builds.
