// Cloudflare Worker: وسيط لطلبات player_api.php بس (مش للفيديو).
// الإعداد: Settings → Variables: ALLOW = host:port بتاع سيرفرك (مثلاً example.com:8080)، ORIGIN = رابط موقعك (https://xxx.vercel.app)
export default {
  async fetch(req, env) {
    const cors = { "access-control-allow-origin": env.ORIGIN || "*" };
    const u = new URL(req.url).searchParams.get("u");
    if (!u) return new Response("missing u", { status: 400, headers: cors });
    let t; try { t = new URL(u); } catch { return new Response("bad url", { status: 400, headers: cors }); }
    if (!env.ALLOW || t.host !== env.ALLOW || !t.pathname.endsWith("/player_api.php"))
      return new Response("forbidden", { status: 403, headers: cors });
    const r = await fetch(u);
    return new Response(r.body, { status: r.status, headers: { ...cors, "content-type": r.headers.get("content-type") || "application/json" } });
  }
};
