import { useRef, useState, type ReactNode } from "react";
import { Navigate, createFileRoute } from "@tanstack/react-router";
import { Check, Copy, ExternalLink, Headphones, Play, Youtube, X } from "lucide-react";
import abpLogo from "@/assets/amare-planet.webp";
import { useSession } from "@/lib/auth";
import { isAmareMember, useAccount, usePrograms } from "../account";
import { referralUrl } from "../Links";
import { Loading } from "../ui";
import {
  CAPTIONS,
  CONTACTS,
  HASHTAGS,
  INTRO_VIDEO,
  LISTEN,
  TIERS,
  WATCH,
  fillLink,
  isAwaiting,
  videoSource,
  type HubLink,
} from "../hub-content";

// The Amare's Big Planet ambassador hub. Links, contacts, tiers and captions
// come from ../hub-content.ts; this file is layout and copy only.

export const Route = createFileRoute("/dashboard_/hub")({
  head: () => ({
    meta: [
      { title: "ABP Ambassador Hub | JOAT Global Partners" },
      { name: "robots", content: "noindex" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@400;700&display=swap",
      },
    ],
  }),
  component: Hub,
});

const AMARE = "amare";

function Hub() {
  const { session, loading } = useSession();
  const account = useAccount(session?.user.id);
  const { data: programs } = usePrograms();

  if (loading) return <Loading />;
  if (!session) return <Navigate to="/login" />;
  if (account.isLoading) return <Loading label="Loading your account" />;
  if (!isAmareMember(account.data)) return <Navigate to="/dashboard" />;
  const membership = account.data!.memberships.find((m) => m.program_id === AMARE)!;

  const program = programs?.find((p) => p.id === AMARE);
  // Suspended members see the hub but get no link to share.
  const myLink =
    membership.status === "approved" && program?.site_url
      ? referralUrl(program, membership.ref_code)
      : null;

  return (
    <div className="abp-hub">
      <Hero />
      <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-8">
        <LinkSection
          id="watch"
          title="Watch"
          intro="Subscribe to both, and share our newest videos with families who'd love them."
          icon={<Youtube className="h-5 w-5" aria-hidden="true" />}
          links={WATCH}
        />
        <LinkSection
          id="listen"
          title="Listen"
          intro="Amare's Big Planet's music, ready for car rides and classrooms. Follow us so new songs show up for you."
          icon={<Headphones className="h-5 w-5" aria-hidden="true" />}
          links={LISTEN}
        />
        <ShareItWell
          myLink={myLink}
          code={membership.status === "approved" ? membership.ref_code : null}
        />
        <Contacts />
        <footer className="abp-muted border-t border-[var(--abp-line)] pt-6 text-center text-sm">
          Amare's Big Planet is veteran-owned and family-founded, and produced by ABP Pictures and
          JOAT Global.
        </footer>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="abp-hero px-4 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <div>
          <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 py-1.5 pl-1.5 pr-4">
            <img src={abpLogo} alt="Amare's Big Planet logo" className="h-10 w-10 rounded-full" />
            <span className="text-sm font-bold">Founding Ambassador Program</span>
          </div>
          <h1 className="mt-6 text-[40px] sm:text-[56px]">Welcome aboard the Galaxy Train</h1>
          <p className="mt-4 max-w-xl text-[17px] text-[#c9d8ff]">
            Your ambassador hub for Amare's Big Planet. Come back anytime for the intro video, our
            channels and music, and everything you need to share ABP well.
          </p>
          <ol className="mt-7 space-y-3">
            {[
              "Watch the intro video.",
              "Follow us on YouTube and Vevo, and save our music.",
              "Share 2 to 4 times a month with your own link.",
            ].map((s, i) => (
              <li key={s} className="flex items-center gap-3">
                <span className="abp-step" aria-hidden="true">
                  {i + 1}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>
        <figure className="m-0">
          <h2 className="mb-3 text-[24px]">Start here: the ambassador intro</h2>
          <IntroVideo />
          <figcaption className="mt-3 text-[#c9d8ff]">
            A few minutes on who we are and how the program works.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/** Logo poster until a URL is set; the player loads only when pressed. */
function IntroVideo() {
  const source = videoSource(INTRO_VIDEO.url);
  const [playing, setPlaying] = useState(false);
  const frame =
    "relative aspect-video w-full overflow-hidden rounded-[18px] border border-white/15 bg-[var(--abp-deep)] shadow-[0_20px_60px_-20px_rgba(47,168,255,0.55)]";

  if (source && playing)
    return (
      <div className={frame}>
        {source.kind === "youtube" ? (
          <iframe
            src={source.src}
            title="Amare's Big Planet ambassador intro video"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <video src={source.src} controls autoPlay className="absolute inset-0 h-full w-full" />
        )}
      </div>
    );

  return (
    <div className={`${frame} flex items-center justify-center`}>
      <img
        src={abpLogo}
        alt=""
        className="absolute left-1/2 top-1/2 aspect-square h-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full object-cover shadow-[0_0_60px_-10px_rgba(47,168,255,0.7)]"
      />
      {source ? (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="relative rounded-full"
          aria-label="Play the ambassador intro video"
        >
          <span className="abp-play">
            <Play className="ml-1 h-9 w-9" fill="currentColor" aria-hidden="true" />
          </span>
        </button>
      ) : (
        <span className="abp-await absolute bottom-4 left-4 bg-[var(--abp-deep)]">
          Awaiting link
        </span>
      )}
    </div>
  );
}

const Awaiting = () => <span className="abp-await">Awaiting link</span>;

function SectionHead({
  id,
  title,
  intro,
  icon,
}: {
  id: string;
  title: string;
  intro?: string;
  icon?: ReactNode;
}) {
  return (
    <div className="mb-6">
      <h2 id={id} className="flex items-center gap-2 text-[32px] sm:text-[38px]">
        {icon && <span className="text-[var(--abp-glow)]">{icon}</span>}
        {title}
      </h2>
      {intro && <p className="abp-muted mt-1 max-w-2xl text-[17px]">{intro}</p>}
    </div>
  );
}

function LinkSection(props: {
  id: string;
  title: string;
  intro: string;
  icon: ReactNode;
  links: HubLink[];
}) {
  return (
    <section aria-labelledby={props.id}>
      <SectionHead {...props} />
      <ul className="grid gap-4 sm:grid-cols-2">
        {props.links.map((l) => (
          <li key={l.label}>
            {isAwaiting(l) ? (
              <div className="abp-card flex h-full flex-col gap-2 p-5">
                <h3 className="text-[20px]">{l.label}</h3>
                <p className="abp-muted m-0">{l.description}</p>
                <div>
                  <Awaiting />
                </div>
              </div>
            ) : (
              <a
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="abp-card abp-card-hover flex h-full min-h-11 items-start justify-between gap-4 p-5 no-underline"
              >
                <span>
                  <span className="block font-['Baloo_2'] text-[20px] font-semibold">
                    {l.label}
                  </span>
                  <span className="abp-muted mt-1 block">{l.description}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
                <ExternalLink
                  className="mt-1 h-5 w-5 shrink-0 text-[var(--abp-glow)]"
                  aria-hidden="true"
                />
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Copies text; falls back to a hidden textarea, then asks the visitor to copy by hand. */
function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number>(undefined);
  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      ta.remove();
    }
    setState(ok ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), ok ? 1600 : 4000);
  };
  return (
    <button
      type="button"
      onClick={() => void copy()}
      className="abp-btn shrink-0"
      aria-label={`Copy ${label}`}
    >
      {state === "copied" ? (
        <Check className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4" aria-hidden="true" />
      )}
      <span aria-live="polite">
        {state === "copied" ? "Copied" : state === "failed" ? "Select and copy" : "Copy"}
      </span>
    </button>
  );
}

function CopyRow({ text, label }: { text: string; label: string }) {
  return (
    <li className="flex flex-col gap-3 rounded-[14px] border border-[var(--abp-line)] p-4 sm:flex-row sm:items-start sm:justify-between">
      <p className="m-0 min-w-0 break-words select-all">{text}</p>
      <CopyButton text={text} label={label} />
    </li>
  );
}

function Panel({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) {
  return (
    <div className="abp-card abp-card-hover p-5 sm:p-6">
      <h3 className="text-[24px]">{title}</h3>
      {sub && <p className="abp-muted mt-1 mb-0">{sub}</p>}
      <div className="mt-4">{children}</div>
    </div>
  );
}

const ROLE = [
  "Share ABP content 2 to 4 times a month.",
  "Use your unique link or code on every app or shop post.",
  "Send a short monthly report: posts, reach, clicks and partner leads.",
  "Once a quarter, a short at-home Family Connection video with the ABCs app. Written parent permission, and ABP approves it before posting.",
  "Introduce ABP to parent groups, schools and libraries, following their rules and never spamming.",
];

const SAY = [
  "A learning world where every kind of mind belongs.",
  "Learn your ABCs with Amare and the Galaxy Train crew.",
  "Stories, music, and learning made by a family, for families.",
];

const AVOID = [
  "Promising clinical or behavioral results.",
  "Describing autism as a problem to fix.",
  "Misspelling the name: always Amare's, never Amari.",
  "Sharing unreleased episodes or story details.",
  "Altering logos or characters, or posting identifiable children without written parent permission.",
];

function ShareItWell({ myLink, code }: { myLink: string | null; code: string | null }) {
  const top = Math.max(...TIERS.map((t) => t.rate));
  return (
    <section aria-labelledby="share">
      <SectionHead
        id="share"
        title="Share it well"
        intro="The short version of the ambassador packet. Our tone is warm, joyful, encouraging and respectful."
      />
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Your role each month">
          <ul className="m-0 list-disc space-y-2 pl-5">
            {ROLE.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          {myLink && code && (
            <div className="mt-5">
              <p className="m-0 mb-2 font-bold">Your link (code {code})</p>
              <ul className="m-0 list-none p-0">
                <CopyRow text={myLink} label="your referral link" />
              </ul>
            </div>
          )}
        </Panel>

        <Panel
          title="Your commission on shop sales"
          sub="Current terms, from the ambassador packet."
        >
          <ol
            className="m-0 flex h-48 list-none items-end gap-3 p-0"
            aria-label="Commission tiers, from first to highest"
          >
            {TIERS.map((t) => (
              <li key={t.name} className="flex h-full flex-1 flex-col justify-end text-center">
                <span className="font-['Baloo_2'] text-[22px] font-extrabold">{t.rate}%</span>
                <span
                  aria-hidden="true"
                  className="block rounded-t-[12px]"
                  style={{ background: t.color, height: `${(t.rate / top) * 70}%` }}
                />
                <span className="abp-muted mt-1 text-sm font-bold">{t.name}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 mb-0">
            Staying consistent means meeting every monthly minimum. Reach 20% in your first year and
            keep it for life while you post at least twice a month and share a Family Connection
            video each quarter. Rewards on app installs are coming once installs can be tracked.
          </p>
        </Panel>

        <Panel title="Captions to copy" sub="Swap in your own link before you post.">
          <ul className="m-0 list-none space-y-3 p-0">
            {CAPTIONS.map((c, i) => (
              <CopyRow key={c} text={fillLink(c, myLink)} label={`caption ${i + 1}`} />
            ))}
            <CopyRow text={HASHTAGS} label="hashtags" />
          </ul>
        </Panel>

        <Panel title="Say this">
          <ul className="m-0 list-none space-y-2 p-0">
            {SAY.map((s) => (
              <li key={s} className="flex gap-2">
                <Check className="mt-1 h-5 w-5 shrink-0 text-[var(--abp-yes)]" aria-hidden="true" />
                <span>“{s}”</span>
              </li>
            ))}
          </ul>
          <h3 className="mt-6 text-[24px]">Avoid</h3>
          <ul className="mt-3 mb-0 list-none space-y-2 p-0">
            {AVOID.map((s) => (
              <li key={s} className="flex gap-2">
                <X className="mt-1 h-5 w-5 shrink-0 text-[var(--abp-no)]" aria-hidden="true" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 mb-0 font-bold">
            Disclose the partnership with #ABPAmbassador, and #ad where required.
          </p>
        </Panel>
      </div>
    </section>
  );
}

function Contacts() {
  return (
    <section aria-labelledby="questions">
      <SectionHead id="questions" title="Questions? We're here." />
      <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
        {CONTACTS.map((c) => (
          <li key={c.role} className="abp-card flex flex-col gap-1 p-5">
            <p className="m-0 text-sm font-bold uppercase tracking-wide text-[var(--abp-glow)]">
              {c.role}
            </p>
            <h3 className="text-[22px]">{c.name}</h3>
            {c.title && <p className="abp-muted m-0">{c.title}</p>}
            <div className="mt-3">
              {isAwaiting(c.action) ? (
                <Awaiting />
              ) : (
                <a
                  href={c.action.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="abp-btn abp-btn-orange no-underline"
                >
                  {c.action.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
