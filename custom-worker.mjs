// Canonical apex host redirect, evaluated before OpenNext routing/trailing-slash normalization.
// Deployed with assets.run_worker_first=true, so this also covers static assets at guapopet.com.
import worker from "./.open-next/worker.js";

export * from "./.open-next/worker.js";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.hostname === "guapopet.com") {
      url.protocol = "https:";
      url.hostname = "www.guapopet.com";
      url.port = "";
      return Response.redirect(url.toString(), 301);
    }
    return worker.fetch(request, env, ctx);
  },
};
