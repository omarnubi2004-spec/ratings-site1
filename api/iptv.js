// وسيط على Vercel: بيمرر طلبات player_api.php لسيرفر الـ IPTV بتاعك بس (مش الفيديو).
// الإعداد: Vercel → Project → Settings → Environment Variables → ALLOW = cafott.com (ممكن أكتر من واحد بفاصلة: cafott.com,xtvip.net) ثم Redeploy.
module.exports = async (req, res) => {
  const u = req.query && req.query.u;
  if (!u) return res.status(400).send("missing u");
  let t;
  try { t = new URL(u); } catch (e) { return res.status(400).send("bad url"); }
  const allow = (process.env.ALLOW || "").toLowerCase().split(",").map((x) => x.trim()).filter(Boolean);
  if (!allow.includes(t.host.toLowerCase()) || !t.pathname.endsWith("/player_api.php"))
    return res.status(403).send("forbidden");
  try {
    const r = await fetch(u, { headers: { "user-agent": "Mozilla/5.0" } });
    const body = await r.text();
    res.setHeader("content-type", r.headers.get("content-type") || "application/json");
    res.setHeader("cache-control", "no-store");
    res.status(r.status).send(body);
  } catch (e) {
    res.status(502).send("upstream error: " + e.message);
  }
};
