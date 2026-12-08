// POST /api/rsvp — guests can only WRITE their own reply. There is no way to read replies here.
import { getStore } from "@netlify/blobs";

const clip = (s, n) => String(s ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);
const out = (o, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export default async (req) => {
  if (req.method !== "POST") return out({ error: "POST only" }, 405);
  let b;
  try { b = await req.json(); } catch { return out({ error: "Bad request" }, 400); }
  if (!b || typeof b !== "object") return out({ error: "Bad request" }, 400);

  const id = String(b.id || "");
  if (!/^[A-Za-z0-9-]{8,64}$/.test(id)) return out({ error: "Bad id" }, 400);
  const name = clip(b.name, 80);
  const attending = b.attending === "yes" ? "yes" : b.attending === "no" ? "no" : null;
  if (!name || !attending) return out({ error: "Name and attendance required" }, 400);

  const yes = attending === "yes";
  const count = yes ? Math.min(10, Math.max(1, parseInt(b.count) || 1)) : 0;
  const alc = yes ? Math.min(count, Math.max(0, parseInt(b.alc) || 0)) : 0;
  const rec = { name, attending, count, alc, drink: yes ? clip(b.drink, 60) : "", diet: yes ? clip(b.diet, 300) : "",
    msg: clip(b.msg, 300), inv: clip(b.inv, 80), at: new Date().toISOString() };

  try {
    await getStore("rsvps").setJSON(id, rec);   // one record per guest id (re-submitting updates it)
    return out({ ok: true });
  } catch (e) {
    return out({ error: "Could not save" }, 500);
  }
};

export const config = { path: "/api/rsvp" };
