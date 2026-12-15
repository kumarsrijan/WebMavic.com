// Sends www.webmavic.in to webmavic.in (keeping path and query), serves everything else from the static assets.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.webmavic.in") {
      url.hostname = "webmavic.in";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
