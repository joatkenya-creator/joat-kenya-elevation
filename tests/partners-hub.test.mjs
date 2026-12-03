// ABP Ambassador Hub content (src/portal/hub-content.ts): every link starts
// unverified, empty URLs become "Awaiting link", captions take the referral
// link, and the video helper only embeds what it recognises.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  ALL_LINKS,
  CAPTIONS,
  INTRO_VIDEO,
  TIERS,
  fillLink,
  isAwaiting,
  videoSource,
} from "../src/portal/hub-content.ts";

assert.ok(ALL_LINKS.length >= 8);
for (const l of ALL_LINKS) {
  assert.equal(l.verified, false, `${l.label} must start unverified`);
  if (!isAwaiting(l)) assert.match(l.url, /^https:\/\//, `${l.label} must be https`);
}
assert.ok(isAwaiting(INTRO_VIDEO));
assert.ok(isAwaiting({ label: "x", url: "  ", verified: false }));

const ref = "https://amaresbigplanet.com/?ref=98NXCR22";
for (const c of CAPTIONS) {
  assert.ok(c.includes("[your link]"));
  assert.ok(fillLink(c, ref).endsWith(ref));
  assert.equal(fillLink(c, null), c);
}

const yt = (u) => videoSource(u)?.src;
const embed = "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0&autoplay=1";
assert.equal(yt("https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=3"), embed);
assert.equal(yt("https://youtu.be/dQw4w9WgXcQ"), embed);
assert.equal(yt("https://youtube.com/shorts/dQw4w9WgXcQ"), embed);
assert.deepEqual(videoSource("/videos/intro.mp4"), { kind: "file", src: "/videos/intro.mp4" });
assert.equal(videoSource("https://www.youtube.com/@amaresbigplanet"), null);
assert.equal(videoSource("https://evil.example/watch?v=dQw4w9WgXcQ"), null);
assert.equal(videoSource(""), null);

const page = readFileSync(
  new URL("../src/portal/routes/dashboard_.hub.tsx", import.meta.url),
  "utf8",
).replace(/\s+/g, " ");
assert.ok(page.includes("produced by ABP Pictures and JOAT Global."));
assert.ok(!page.includes("JOAT Kenya"));

// The ladder shown in the portal must match what the database lets staff set.
const sql = readFileSync(
  new URL("../supabase/migrations/20261204100000_partner_amare_tiers.sql", import.meta.url),
  "utf8",
);
const allowed = [...sql.matchAll(/in \(([\d., ]+)\)/g)]
  .flatMap((m) => m[1].split(","))
  .map((r) => Math.round(Number(r) * 100))
  .sort((a, b) => a - b);
assert.deepEqual(
  allowed,
  TIERS.map((t) => t.rate).sort((a, b) => a - b),
);

// The first-year Supernova rule reads the same in the terms source and the FAQ.
const { FIRST_YEAR_RULE } = await import("../src/portal/hub-content.ts");
const faq = readFileSync(new URL("../src/portal/faq-data.ts", import.meta.url), "utf8");
assert.ok(faq.includes(FIRST_YEAR_RULE), "FAQ must state the first-year 20% rule");
assert.match(
  readFileSync(new URL("../src/portal/routes/terms.tsx", import.meta.url), "utf8"),
  /\{FIRST_YEAR_RULE\}/,
);
