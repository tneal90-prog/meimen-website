# Meimen website

The public site for Meimen (meimenind.com). Two static pages for two audiences.

- `public/index.html`: the buyer page (English), served at meimenind.com.
- `public/brands.html`: the brand page (Chinese), served at meimenind.com/brands. Includes the ROI calculator.
- `public/fonts/`: self-hosted fonts, so the pages load nothing from outside services. `noto-sans-sc-subset.woff2` holds only the Chinese characters used on the pages. If Chinese text changes, rebuild the subset or new characters fall back to the system font.
- `public/steps/`: the looping "how it works" illustrations (animated WebP, with a PNG still for visitors who have reduced motion on).
- `public/logo.png`: the Meimen wordmark.
- The hero warehouse animation is a WebGL script at the end of each page. Browsers without WebGL show a static illustration instead.
- `src/worker.js`: sends visitors from mainland China, Hong Kong, Macau or Taiwan, or with a Chinese-language browser, from the home page to `/brands`. `/?buyers` always shows the buyer page.
- `wrangler.jsonc`: tells Cloudflare to run the worker in front of the `public` folder.

There is no build step. A push to `main` publishes the site through Cloudflare Workers Builds.
