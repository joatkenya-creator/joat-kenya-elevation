// ABP Ambassador Hub (/dashboard/hub): every link, contact, placeholder,
// commission tier and caption on the page lives here, so marketing's
// corrections are a one-file edit.
//
// - Leave `url` empty ("") and the page shows a dashed orange "Awaiting link"
//   tag instead of a link.
// - Set `verified: true` only once marketing has checked that entry.
// - Pure data and helpers (no imports), so tests/partners-hub.test.mjs can
//   check them in Node.

export type HubLink = {
  label: string;
  description?: string;
  url: string;
  verified: boolean;
};

export type HubContact = {
  role: string;
  name: string;
  title: string;
  action: HubLink;
};

/** The intro video marketing approved. A YouTube URL, or a video file served
 *  from the portal itself (e.g. "/videos/abp-intro.mp4" in portal/public). */
export const INTRO_VIDEO: HubLink = {
  label: "Ambassador intro video",
  url: "",
  verified: false,
};

export const WATCH: HubLink[] = [
  {
    label: "Amare's Big Planet on YouTube",
    description: "Our main channel: episodes, songs and Shorts",
    url: "https://www.youtube.com/@amaresbigplanet",
    verified: false,
  },
  {
    label: "Amare's Big Planet on Vevo",
    description: "Official music videos",
    url: "https://www.youtube.com/@amaresbigplanetvevo",
    verified: false,
  },
];

export const LISTEN: HubLink[] = [
  {
    label: "Spotify",
    description: "Amare's Big Planet artist page",
    url: "https://open.spotify.com/artist/6iFlqHjMr7LDP0C5LsKksa",
    verified: false,
  },
  {
    label: "Tidal",
    description: "Amare's Big Planet artist page",
    url: "https://tidal.com/artist/83117981/u",
    verified: false,
  },
];

export const CONTACTS: HubContact[] = [
  {
    role: "Ambassador Program Lead",
    name: "Feizun Khaoma",
    title: "Lead ambassador",
    action: { label: "Contact Feizun", url: "", verified: false },
  },
  {
    role: "Marketing",
    name: "Keziah Kiarie",
    title: "Senior Marketing Director",
    action: {
      label: "Contact Kez",
      url: "https://biobiz.app/card/keziah-mn4fgl",
      verified: false,
    },
  },
  {
    role: "Ambassador group chat",
    name: "Platform and invite link",
    title: "",
    action: { label: "Join the group chat", url: "", verified: false },
  },
];

/** Amare's Big Planet commission on shop sales, from the ambassador packet.
 *  Used across the portal (terms, FAQ, programme page, admin). Must match
 *  set_commission_rate (migration 20261204100000); tests/partners-hub.test.mjs checks. */
export const TIERS = [
  { rate: 8, name: "Launch", color: "#3b6df0" },
  { rate: 10, name: "Orbit", color: "#2b8be8" },
  { rate: 15, name: "Galaxy", color: "#7a4fe0" },
  { rate: 20, name: "Supernova", color: "#ff8a00" },
];

/** "8% Launch, 10% Orbit, 15% Galaxy and 20% Supernova" */
export const LADDER_TEXT = TIERS.map((t) => `${t.rate}% ${t.name}`)
  .join(", ")
  .replace(/, (?=[^,]*$)/, " and ");
export const TOP_RATE = TIERS[TIERS.length - 1].rate;

/** Special case: Supernova reached in the first year is kept for life while
 *  the ambassador stays active. Shown in the terms and FAQ; the hub says it in
 *  its own words. Staff see a reminder before moving such an ambassador down. */
export const FIRST_YEAR_RULE = `If you reach ${TOP_RATE}% ${TIERS[TIERS.length - 1].name} within your first year, you keep ${TOP_RATE}% for as long as you post at least twice a month and share a Family Connection video each quarter.`;

/** "[your link]" is replaced with the ambassador's referral link when known. */
export const LINK_PLACEHOLDER = "[your link]";

export const CAPTIONS = [
  "Tracing letters just got fun! Download Amare's Big Planet: ABCs free on Google Play and the App Store. [your link]",
  "Representation matters. Amare's Big Planet celebrates every kind of learner. Explore the shop: [your link]",
  "New ABP music is here! Dance, sing, and learn with the Galaxy Train crew. [your link]",
];

export const HASHTAGS =
  "#AmaresBigPlanet #ABP #GalaxyTrain #AutismAcceptance #NeurodiversityRocks #InclusiveLearning #ABPAmbassador";

export const isAwaiting = (link: HubLink) => link.url.trim() === "";

export const fillLink = (text: string, referralUrl: string | null) =>
  referralUrl ? text.replaceAll(LINK_PLACEHOLDER, referralUrl) : text;

/** Every link on the page, in page order: the list marketing checks. */
export const ALL_LINKS: HubLink[] = [
  INTRO_VIDEO,
  ...WATCH,
  ...LISTEN,
  ...CONTACTS.map((c) => ({ ...c.action, label: `${c.role}: ${c.action.label}` })),
];

/**
 * What the video panel plays. YouTube links become a privacy-enhanced
 * (youtube-nocookie) embed; a same-site path or .mp4/.webm/.mov URL plays in
 * a <video> element. Anything else returns null and the page shows the poster.
 */
export function videoSource(url: string): { kind: "youtube" | "file"; src: string } | null {
  const raw = url.trim();
  if (!raw) return null;
  if (/^\/(?!\/)/.test(raw) || /\.(mp4|webm|mov)(\?|#|$)/i.test(raw))
    return { kind: "file", src: raw };
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^(www\.|m\.)/, "");
  let id: string | null = null;
  if (host === "youtu.be") id = u.pathname.slice(1).split("/")[0];
  else if (host === "youtube.com" || host === "youtube-nocookie.com")
    id =
      u.searchParams.get("v") ??
      u.pathname.match(/^\/(?:embed|shorts|live)\/([^/?#]+)/)?.[1] ??
      null;
  if (!id || !/^[\w-]{6,20}$/.test(id)) return null;
  return { kind: "youtube", src: `https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1` };
}
