// GET /api/admin — returns every reply, but only with the couple's ADMIN_PASSWORD (header x-admin-key).
import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";

const out = (o, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
const hash = (v) => crypto.createHash("sha256").update(String(v)).digest();
const same = (a, b) => crypto.timingSafeEqual(hash(a), hash(b));

export default async (req) => {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return out({ error: "ADMIN_PASSWORD is not set" }, 500);
  if (!same(req.headers.get("x-admin-key") || "", pw)) {
    await new Promise((r) => setTimeout(r, 700));          // slows down password guessing
    return out({ error: "Unauthorized" }, 401);
  }
  try {
    const store = getStore({ name: "rsvps", consistency: "strong" });
    const { blobs } = await store.list();
    const rows = (await Promise.all(blobs.map((b) => store.get(b.key, { type: "json" })))).filter(Boolean);
    return out(rows);
  } catch (e) {
    return out({ error: "Could not load" }, 500);
  }
};

export const config = { path: "/api/admin" };
