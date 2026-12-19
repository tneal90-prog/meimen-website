// Sends visitors from mainland China, Hong Kong, Macau or Taiwan, or with a Chinese-language
// browser, from the home page to the brand page. "/?buyers" always shows the buyer page.
const BRAND_REGIONS = ["CN", "HK", "MO", "TW"];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/" && !url.searchParams.has("buyers")) {
      const country = request.cf && request.cf.country;
      const language = (request.headers.get("accept-language") || "").trim().toLowerCase();
      if (BRAND_REGIONS.includes(country) || language.startsWith("zh")) {
        return new Response(null, {
          status: 302,
          headers: { Location: url.origin + "/brands", "Cache-Control": "no-store", Vary: "Accept-Language" },
        });
      }
    }
    return env.ASSETS.fetch(request);
  },
};
