import { useId, useState, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  ChevronDown,
  Copy,
  FileText,
  LayoutDashboard,
  Megaphone,
  Palette,
  Share2,
  Users,
  Briefcase,
} from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Chatbot } from "@/components/site/Chatbot";
import { BackToTop } from "@/components/site/BackToTop";
import { breadcrumbJsonLd, faqPageJsonLd, seo } from "@/lib/seo";
import { FALLBACK_SERVICES } from "@/data/services-catalog";
import siteHome from "@/assets/affiliate/site-home.webp";
import siteServices from "@/assets/affiliate/site-services.webp";
import siteVa from "@/assets/affiliate/site-va.webp";

/**
 * JOAT Global programme terms. The single place to change them.
 * Source (2 Dec 2026): live `affiliate_programs` row for id "joat"
 * (commission_rate 0.08, attribution_window_days 30, last_touch, hold_days 30)
 * and the portal's terms §5. No minimum payout exists in the payout code.
 */
const PROGRAMME = {
  id: "joat",
  ratePct: 8,
  maxRatePct: 10, // discretionary, confirmed in writing
  maxRateWithinMonths: 6,
  basis: "the referred client's first invoice, on the amount actually paid",
  cookieDays: 30,
  holdDays: 30,
  currency: "USD",
  payoutSchedule: "Monthly",
  payoutMethods: "M-Pesa or bank transfer",
  minimumPayout: "No minimum",
  costToJoin: "$0",
};

const PORTAL = "https://partners.joat-global.com";
const UTM = "utm_source=joat-global.com&utm_medium=affiliate_page&utm_campaign=partner_signup";
const LINKS = {
  apply: `${PORTAL}/apply?program=${PROGRAMME.id}&${UTM}`,
  login: `${PORTAL}/login?${UTM}`,
  terms: `${PORTAL}/terms?${UTM}`,
};

const usd = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: PROGRAMME.currency,
    maximumFractionDigits: 0,
  }).format(n);

const faqs = [
  {
    q: "Who can become a JOAT Global partner?",
    a: "Anyone 18 or over who works with businesses that could use our virtual assistants, AI and automation, marketing, software or media services: consultants, agencies, advisers and community leaders. Every application is reviewed by our team.",
  },
  {
    q: "What exactly earns commission?",
    a: `${PROGRAMME.ratePct}% of ${PROGRAMME.basis}. Inquiries, proposals and unpaid invoices don't earn, and later invoices from the same client don't earn.`,
  },
  {
    q: "Can my rate go up?",
    a: `Everyone starts at ${PROGRAMME.ratePct}%. Partners who grow their referred sales may be moved to ${PROGRAMME.maxRatePct}% within their first ${PROGRAMME.maxRateWithinMonths} months. We confirm any change in writing, and it applies to sales made after the change.`,
  },
  {
    q: "How is a referral tracked?",
    a: `Through your personal referral link and code. If the business contacts us within ${PROGRAMME.cookieDays} days of clicking your link, the referral is yours; if they click more than one partner's link, the last click counts.`,
  },
  {
    q: "When and how am I paid?",
    a: `Commission is held for ${PROGRAMME.holdDays} days after the client's payment is confirmed, then approved by our team. Payouts are ${PROGRAMME.payoutSchedule.toLowerCase()}, in US dollars, by ${PROGRAMME.payoutMethods}. There's no minimum payout.`,
  },
  {
    q: "Does it cost anything to join?",
    a: "No. Joining is free and needs no purchase, and there are no targets to hit.",
  },
  {
    q: "Can I refer my own business?",
    a: "No. Referring your own business doesn't earn commission, and there are no rewards for recruiting other partners. You earn only on clients you introduce yourself.",
  },
  {
    q: "Do I have to disclose that I'm a partner?",
    a: "Yes, every time, next to your link. The partner resources include ready-made disclosure lines you can copy.",
  },
];

export const Route = createFileRoute("/affiliate")({
  component: AffiliatePage,
  head: () => ({
    ...seo({
      title: "Partner Program: Earn by Referring Clients | JOAT Global",
      description: `Refer businesses to JOAT Global's virtual assistant, AI, marketing and software services and earn ${PROGRAMME.ratePct}% of their first paid invoice. Free to join.`,
      path: "/affiliate",
      image: "https://joat-global.com/og/affiliate.png",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbJsonLd("Partner Program", "/affiliate")),
      },
      { type: "application/ld+json", children: JSON.stringify(faqPageJsonLd(faqs)) },
    ],
  }),
});

/* ─── Small shared pieces ──────────────────────────────────────────────── */

const btnPrimary =
  "inline-flex items-center justify-center gap-2 min-h-11 px-6 py-3 rounded-md bg-(--joat-red) text-white font-semibold hover:brightness-110 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--joat-red)";
const btnSecondary =
  "inline-flex items-center justify-center gap-2 min-h-11 px-6 py-3 rounded-md border border-border bg-card text-foreground font-semibold hover:bg-muted transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--joat-red)";

function ApplyButton({ className = "" }: { className?: string }) {
  return (
    <a href={LINKS.apply} className={`${btnPrimary} ${className}`}>
      Become a partner
      <ArrowRight className="w-4 h-4" aria-hidden="true" />
    </a>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
      <span className="h-1.5 w-1.5 rounded-full bg-(--joat-gold)" aria-hidden="true" />
      {children}
    </p>
  );
}

function SectionHead({
  eyebrow,
  title,
  intro,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-3 text-3xl lg:text-5xl font-bold text-foreground">{title}</h2>
        {intro && <p className="mt-4 text-muted-foreground leading-relaxed">{intro}</p>}
      </div>
      {action}
    </div>
  );
}

/** Mock-up frame; the contents are illustration only, hidden from screen readers. */
function Mock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="relative rounded-xl border border-border bg-background p-4">
      <span className="absolute right-3 top-3 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <div aria-hidden="true">{children}</div>
    </div>
  );
}

/* ─── Page ─────────────────────────────────────────────────────────────── */

function AffiliatePage() {
  return (
    <div
      className="min-h-screen bg-background text-foreground antialiased"
      style={{ fontFamily: "Inter, system-ui, sans-serif" }}
    >
      <Navbar />
      <main className="pt-20">
        <Hero />
        <Stats />
        <Calculator />
        <Why />
        <HowItWorks />
        <Recommending />
        <WhoFor />
        <Toolkit />
        <AtAGlance />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <Chatbot />
      <BackToTop />
    </div>
  );
}

function Hero() {
  return (
    <section className="py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-foreground">
            <BadgeCheck className="w-3.5 h-3.5 text-(--joat-red)" aria-hidden="true" />
            Partner Program
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] text-foreground">
            Recommend JOAT Global.{" "}
            <em className="text-(--joat-red)">Earn on every client you bring.</em>
          </h1>
          <p className="mt-6 max-w-xl text-base lg:text-lg text-muted-foreground leading-relaxed">
            Know a business that's drowning in leads, admin or marketing? Introduce them to JOAT
            Global. When they become a client and pay their first invoice, you earn{" "}
            {PROGRAMME.ratePct}% of it. Your links, referrals and payouts all live in your own
            partner dashboard.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ApplyButton />
            <a href={LINKS.login} className={btnSecondary}>
              Partner login
            </a>
          </div>
          <a
            href="#calculator"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline underline-offset-4 hover:text-(--joat-red)"
          >
            See what you could earn
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          </a>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3 text-sm text-foreground">
            {[
              "Free to join, no purchase",
              "Single-level: no recruiting",
              "Tracked in your dashboard",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2">
                <Check className="w-4 h-4 mt-0.5 shrink-0 text-(--joat-red)" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Floating visual: example link chip and example commission toast. */}
        <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-(--shadow-card)">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Example · your referral link
            </p>
            <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-border bg-background px-3 py-2.5 font-mono text-sm">
              <span className="truncate">joat-global.com/?ref=YOURCODE</span>
              <Copy className="w-4 h-4 shrink-0 text-muted-foreground" />
            </div>
            <div className="mt-6 grid grid-cols-3 gap-2 text-center">
              {FALLBACK_SERVICES.slice(0, 3).map((s) => (
                <div key={s.title} className="rounded-lg bg-muted px-2 py-3">
                  <s.icon className="mx-auto w-5 h-5 text-(--joat-red)" />
                  <p className="mt-1.5 text-[11px] leading-tight text-foreground">{s.title}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="dark absolute -bottom-8 -left-2 sm:-left-8 w-64 rounded-2xl bg-(--joat-navy-deep) p-4 text-foreground shadow-(--shadow-glow)">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Example
            </p>
            <p className="mt-1 text-sm font-semibold">New commission</p>
            <p className="mt-1 text-2xl font-bold text-(--joat-gold)">
              +{usd(2000 * (PROGRAMME.ratePct / 100))}
            </p>
            <p className="text-xs text-muted-foreground">First invoice of {usd(2000)} paid</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    {
      v: `${PROGRAMME.ratePct}%`,
      l: "Commission",
      s: `Up to ${PROGRAMME.maxRatePct}% within ${PROGRAMME.maxRateWithinMonths} months`,
    },
    { v: "1st invoice", l: "Commission applies to", s: "On the amount actually paid" },
    { v: `${PROGRAMME.cookieDays} days`, l: "Referral window", s: "Last click counts" },
    { v: PROGRAMME.costToJoin, l: "Cost to join", s: "No purchase, no targets" },
  ];
  return (
    <section aria-labelledby="stats-title" className="pb-16 lg:pb-20 pt-8">
      <h2 id="stats-title" className="sr-only">
        The programme in numbers
      </h2>
      <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((x) => (
          <div key={x.l} className="glass rounded-2xl p-5 sm:p-6">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">{x.l}</p>
            <p className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">{x.v}</p>
            <p className="mt-1 text-xs sm:text-sm text-muted-foreground">{x.s}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Calculator() {
  const [invoice, setInvoice] = useState(2000);
  const [perMonth, setPerMonth] = useState(2);
  const ids = useId();
  const perCustomer = Math.max(0, invoice) * (PROGRAMME.ratePct / 100);
  const perYear = perMonth * 12;

  return (
    <section id="calculator" className="py-20 lg:py-24 bg-navy-deep scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8">
        <SectionHead
          eyebrow="Earnings calculator"
          title="See what you could earn."
          intro="JOAT Global's work is quoted per client, so enter a typical first invoice for the kind of business you'd refer."
        />
        <div className="grid lg:grid-cols-2 gap-5">
          <div className="glass rounded-3xl p-6 sm:p-8 space-y-8">
            <div>
              <label htmlFor={`${ids}-inv`} className="block font-semibold text-foreground">
                Typical first invoice (US$)
              </label>
              <input
                id={`${ids}-inv`}
                type="number"
                inputMode="numeric"
                min={0}
                step={100}
                value={invoice}
                onChange={(e) => setInvoice(Number(e.target.value) || 0)}
                className="mt-2 w-full min-h-11 rounded-md border border-border bg-background px-3 text-lg text-foreground focus-visible:outline-2 focus-visible:outline-(--joat-red)"
              />
            </div>
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor={`${ids}-n`} className="font-semibold text-foreground">
                  Referrals per month
                </label>
                <span className="text-2xl font-bold text-foreground">{perMonth}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                New businesses you refer that become paying clients.
              </p>
              <input
                id={`${ids}-n`}
                type="range"
                min={1}
                max={50}
                value={perMonth}
                aria-valuetext={`${perMonth} per month`}
                onChange={(e) => setPerMonth(Number(e.target.value))}
                className="mt-4 w-full accent-(--joat-red) min-h-11"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>1</span>
                <span>50</span>
              </div>
            </div>
          </div>

          <div className="dark rounded-3xl bg-(--joat-navy-deep) p-6 sm:p-8 text-foreground flex flex-col">
            <p className="text-sm text-muted-foreground">Estimated commission per year</p>
            <output
              htmlFor={`${ids}-inv ${ids}-n`}
              className="mt-2 block text-5xl sm:text-6xl font-bold text-(--joat-gold)"
            >
              {usd(perCustomer * perYear)}
            </output>
            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6">
              <div>
                <dt className="text-sm text-muted-foreground">Per client</dt>
                <dd className="mt-1 text-2xl font-bold">{usd(perCustomer)}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Clients per year</dt>
                <dd className="mt-1 text-2xl font-bold">{perYear}</dd>
              </div>
            </dl>
            <p className="mt-6 text-sm text-muted-foreground">
              At the {PROGRAMME.ratePct}% starting rate, on first invoices only. An illustration,
              not a promise: we make no guarantee of income.
            </p>
            <ApplyButton className="mt-auto self-start" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Why() {
  const cards = [
    {
      title: "Commission you can explain in one line",
      text: `${PROGRAMME.ratePct}% of the first invoice the client pays. No tiers to decode, no points.`,
      mock: (
        <Mock label="Example">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">First invoice paid</span>
              <span className="font-semibold">{usd(2000)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Your rate</span>
              <span className="font-semibold">{PROGRAMME.ratePct}%</span>
            </div>
            <div className="flex justify-between border-t border-border pt-2">
              <span className="font-semibold">You earn</span>
              <span className="font-bold text-(--joat-red)">
                {usd(2000 * (PROGRAMME.ratePct / 100))}
              </span>
            </div>
          </div>
        </Mock>
      ),
    },
    {
      title: `A ${PROGRAMME.cookieDays}-day referral window`,
      text: "Businesses take time to decide. If they get in touch within the window, the referral is yours.",
      mock: (
        <Mock label="Illustration">
          <div className="flex items-center justify-center py-1">
            <svg viewBox="0 0 120 120" className="w-28 h-28">
              <circle cx="60" cy="60" r="50" fill="none" stroke="var(--border)" strokeWidth="10" />
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="var(--joat-red)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray="314"
                strokeDashoffset="78"
                transform="rotate(-90 60 60)"
              />
              <text
                x="60"
                y="58"
                textAnchor="middle"
                className="fill-foreground"
                fontSize="26"
                fontWeight="700"
              >
                {PROGRAMME.cookieDays}
              </text>
              <text
                x="60"
                y="78"
                textAnchor="middle"
                className="fill-muted-foreground"
                fontSize="12"
              >
                days
              </text>
            </svg>
          </div>
        </Mock>
      ),
    },
    {
      title: "Easy to recommend",
      text: "One partner for virtual assistants, AI and automation, marketing, software and media, so most businesses need at least one of them.",
      mock: (
        <Mock label="Our services">
          <div className="flex flex-wrap gap-1.5 pt-4">
            {FALLBACK_SERVICES.slice(0, 5).map((s) => (
              <span
                key={s.title}
                className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs"
              >
                <s.icon className="w-3 h-3 text-(--joat-red)" />
                {s.title}
              </span>
            ))}
          </div>
        </Mock>
      ),
    },
    {
      title: "Every click and sale in one dashboard",
      text: "Watch clicks, referred clients, commission on hold and payouts as they happen.",
      mock: (
        <Mock label="Sample data">
          <div className="flex items-end gap-1.5 h-16 pt-4">
            {[30, 45, 25, 60, 50, 75, 65].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-(--joat-red)/70"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-[11px] text-muted-foreground">
            <span>Clicks</span>
            <span>Last 7 days</span>
          </div>
        </Mock>
      ),
    },
  ];
  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8">
        <SectionHead eyebrow="Why partner with us" title="Simple to share. Clear to earn." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((c) => (
            <div key={c.title} className="glass rounded-2xl p-5 flex flex-col gap-5">
              {c.mock}
              <div>
                <h3 className="text-lg font-bold text-foreground">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      title: "Apply",
      text: "Create a free account and tell us about the businesses you work with. Our team reviews every application.",
      mock: (
        <Mock label="Example">
          <div className="flex items-center gap-2 rounded-lg border border-(--joat-red) bg-card p-2.5 text-sm mt-4">
            <span className="flex h-4 w-4 items-center justify-center rounded bg-(--joat-red)">
              <Check className="w-3 h-3 text-white" />
            </span>
            JOAT Global
          </div>
        </Mock>
      ),
    },
    {
      title: "Share your link",
      text: "Once approved, share your personal link or code with the businesses you know, with a clear disclosure.",
      mock: (
        <Mock label="Example">
          <div className="mt-4 flex items-center justify-between gap-2 rounded-lg border border-border bg-card px-2.5 py-2 font-mono text-xs">
            <span className="truncate">?ref=YOURCODE</span>
            <Copy className="w-3.5 h-3.5 shrink-0" />
          </div>
        </Mock>
      ),
    },
    {
      title: "Get paid",
      text: `After the client pays and a ${PROGRAMME.holdDays}-day hold, we approve your commission and pay out ${PROGRAMME.payoutSchedule.toLowerCase()} by ${PROGRAMME.payoutMethods}.`,
      mock: (
        <Mock label="Example">
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Payout · M-Pesa</span>
            <span className="font-bold">{usd(160)}</span>
          </div>
        </Mock>
      ),
    },
  ];
  return (
    <section className="py-20 lg:py-24 bg-navy-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8">
        <SectionHead eyebrow="How it works" title="Three steps." action={<ApplyButton />} />
        <ol className="grid md:grid-cols-3 gap-5">
          {steps.map((s, i) => (
            <li key={s.title} className="glass rounded-2xl p-6 flex flex-col gap-5">
              {s.mock}
              <div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-(--joat-red) text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-xl font-bold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Recommending() {
  const shots = [
    {
      src: siteHome,
      alt: "The JOAT Global homepage: elite virtual assistants, AI automation and lead generation",
    },
    {
      src: siteServices,
      alt: "The JOAT Global services page, opening with the Virtual Assistants service",
    },
    { src: siteVa, alt: "The JOAT Global real estate virtual assistant services page" },
  ];
  return (
    <section className="dark py-20 lg:py-24 bg-(--joat-navy-deep) text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8">
        <SectionHead
          eyebrow="What you'll be recommending"
          title="Services businesses already need."
          intro="JOAT Global places virtual assistants inside businesses, automates their busywork with AI, and runs marketing built to bring in leads, with in-house software and media teams behind it."
        />
        <div className="grid md:grid-cols-3 gap-4">
          {shots.map((s) => (
            <img
              key={s.src}
              src={s.src}
              alt={s.alt}
              width={960}
              height={525}
              loading="lazy"
              decoding="async"
              className="w-full h-auto rounded-xl border border-border"
            />
          ))}
        </div>
        <ul className="mt-8 flex flex-wrap gap-2">
          {FALLBACK_SERVICES.map((s) => (
            <li
              key={s.title}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm"
            >
              <s.icon className="w-4 h-4 text-(--joat-gold)" aria-hidden="true" />
              {s.title}
            </li>
          ))}
        </ul>
        <Link
          to="/services"
          className="mt-8 inline-flex items-center gap-2 font-semibold text-(--joat-gold) underline underline-offset-4"
        >
          Explore JOAT Global's services
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

function WhoFor() {
  const people = [
    {
      icon: Briefcase,
      title: "Business consultants and advisers",
      idea: "A short post on the admin tasks you see clients drowning in, and how a virtual assistant takes them off their plate.",
    },
    {
      icon: Megaphone,
      title: "Marketing, web and creative agencies",
      idea: "Refer the work you don't do in-house, such as lead response, AI automation or app builds, to round out your offer.",
    },
    {
      icon: Building2,
      title: "Real estate brokers and team leads",
      idea: "Explain why answering a lead in five minutes matters, and how an AI inside sales agent makes that possible.",
    },
    {
      icon: Users,
      title: "Community and network builders",
      idea: "Host a session for your founders' group or chamber on automating the busywork with AI, and share your link after.",
    },
  ];
  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8">
        <SectionHead
          eyebrow="Who it's for"
          title="Built for people businesses trust."
          intro="You don't need to be a salesperson. You need to know business owners who'd benefit."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {people.map((p) => (
            <div key={p.title} className="glass rounded-2xl p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-(--joat-red)/10">
                <p.icon className="w-5 h-5 text-(--joat-red)" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-foreground">{p.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Content idea:</strong> {p.idea}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Toolkit() {
  const tools = [
    {
      icon: Palette,
      title: "Brand kit",
      text: "Download the JOAT Global logo, with simple rules for using it correctly.",
    },
    {
      icon: FileText,
      title: "Ready-to-post copy",
      text: "Talking points and disclosure lines you can copy with one click and adapt to your voice.",
    },
    {
      icon: Share2,
      title: "Share buttons and referral codes",
      text: "Your personal link and code, with one-tap sharing to WhatsApp, Telegram, Facebook, X and more.",
    },
    {
      icon: LayoutDashboard,
      title: "Live dashboard",
      text: "Clicks, referred clients, commission on hold and payouts, updated as they happen.",
    },
  ];
  return (
    <section className="py-20 lg:py-24 bg-navy-deep">
      <div className="max-w-5xl mx-auto px-4 sm:px-5 lg:px-8">
        <SectionHead eyebrow="Partner toolkit" title="Everything you need is in the portal." />
        <div className="grid sm:grid-cols-2 gap-5">
          {tools.map((t) => (
            <div key={t.title} className="glass rounded-2xl p-6 flex gap-4">
              <t.icon className="w-6 h-6 shrink-0 text-(--joat-red)" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-bold text-foreground">{t.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AtAGlance() {
  const rows: [string, string][] = [
    [
      "Commission",
      `${PROGRAMME.ratePct}% to start; up to ${PROGRAMME.maxRatePct}% within your first ${PROGRAMME.maxRateWithinMonths} months, confirmed in writing`,
    ],
    ["Applies to", `The referred client's first invoice only, on the amount actually paid`],
    ["Referral window", `${PROGRAMME.cookieDays} days from the click; the last click counts`],
    [
      "Review period",
      `${PROGRAMME.holdDays}-day hold after payment is confirmed, then team approval`,
    ],
    [
      "Payouts",
      `${PROGRAMME.payoutSchedule}, in US dollars, by ${PROGRAMME.payoutMethods}; refunds reduce commission`,
    ],
    ["Minimum payout", PROGRAMME.minimumPayout],
    ["Approval", "Every application is reviewed by our team"],
    ["Self-referrals", "Referring your own business doesn't earn commission"],
  ];
  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-5 lg:px-8">
        <SectionHead eyebrow="Programme at a glance" title="The rules, in plain terms." />
        <div className="glass rounded-2xl overflow-hidden">
          <table className="w-full text-left text-sm sm:text-base">
            <caption className="sr-only">JOAT Global partner programme rules</caption>
            <tbody>
              {rows.map(([k, v]) => (
                <tr key={k} className="border-b border-border last:border-0 align-top">
                  <th
                    scope="row"
                    className="w-2/5 sm:w-1/3 p-4 sm:p-5 font-semibold text-foreground"
                  >
                    {k}
                  </th>
                  <td className="p-4 sm:p-5 text-muted-foreground">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a
          href={LINKS.terms}
          className="mt-6 inline-flex items-center gap-2 font-semibold text-foreground underline underline-offset-4 hover:text-(--joat-red)"
        >
          Read the full programme terms
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <section className="py-20 lg:py-24 bg-navy-deep">
      <div className="max-w-3xl mx-auto px-4 sm:px-5 lg:px-8">
        <SectionHead eyebrow="FAQ" title="Questions, answered." />
        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="glass rounded-xl">
                <h3 className="text-base font-semibold" style={{ fontFamily: "inherit" }}>
                  <button
                    type="button"
                    id={`${base}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${base}-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full min-h-11 items-center justify-between gap-4 p-5 text-left text-foreground rounded-xl focus-visible:outline-2 focus-visible:outline-(--joat-red)"
                  >
                    {f.q}
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={`${base}-a${i}`}
                  role="region"
                  aria-labelledby={`${base}-q${i}`}
                  hidden={!isOpen}
                  className="px-5 pb-5 text-muted-foreground leading-relaxed"
                >
                  {f.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8">
        <div className="dark rounded-3xl bg-(--joat-navy-deep) px-6 py-14 sm:px-12 text-center text-foreground">
          <h2 className="text-3xl lg:text-5xl font-bold">
            Know a business that needs us?{" "}
            <em className="text-(--joat-gold)">Make the introduction.</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Free to join. Earn {PROGRAMME.ratePct}% of the first invoice for every client you bring.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ApplyButton />
            <a
              href={LINKS.login}
              className="inline-flex items-center justify-center min-h-11 px-6 py-3 rounded-md border border-border font-semibold hover:bg-white/5 transition"
            >
              Partner login
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
