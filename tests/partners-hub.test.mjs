// ABP Ambassador Hub content (src/portal/hub-content.ts): every link starts
// unverified, empty URLs become "Awaiting link", captions take the referral
// link, and the video helper only embeds what it recognises.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  ALL_LINKS,
  CAPTIONS,
  INTRO_VIDEO,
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
