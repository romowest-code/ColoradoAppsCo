import type { Metadata } from "next";
import Image from "next/image";
import {
  DoorTag,
  Shell,
  SiteFooter,
  SiteHeader,
  Wrap,
} from "@/components/mrod/SiteChrome";
import {
  readSubscribeState,
  SignupForm,
} from "@/components/mrod/SignupForm";
import {
  Btn,
  Chip,
  Eyebrow,
  PanelBar,
  Square,
  Stat,
  TextLink,
} from "@/components/mrod/ui";

export const metadata: Metadata = {
  title: "MRod — AI for the Rest of Us",
  description:
    "I find the busywork in your week and hand it to AI. 15 hours a week saved, $2,300 a year cut from my own business. Apps, hands-on help and a weekly video — no jargon, no hype.",
};

const PROOF = [
  { value: "15 ", suffix: "hrs", label: "SAVED PER WEEK" },
  { value: "$2,300", suffix: "+", label: "A YEAR CUT FROM MY OWN SHOP" },
  { value: "20", suffix: "+ yrs", label: "ENTERPRISE TECH, SHIPPING" },
];

// One column on a phone, three on a wider screen. The rules between the
// cells move from top to left as the grid rewraps.
const PROOF_CELL = [
  "sm:pr-6",
  "border-t-2 border-rule pt-6 sm:border-t-0 sm:border-l-2 sm:px-6",
  "border-t-2 border-rule pt-6 sm:border-t-0 sm:border-l-2 sm:px-6",
];

// Swap these three each week when a new video goes up. The thumbnail is
// saved into public/ from YouTube's maxresdefault.jpg for the video.
const LATEST_VIDEO = {
  url: "https://www.youtube.com/watch?v=L5HJvn_Yl7s&t=15s",
  thumb: "/video-ai-built-my-pnl.jpg",
  title: "I Copied My Business Accounts Into AI for My Year-End P&L",
};

// Newest first. Thumbnails are the Short's own title frame (1s in), saved to
// public/shorts/ at 540x960. Add a new Short to the front and drop the last.
const SHORTS = [
  {
    url: "https://www.youtube.com/shorts/orTzoVVeyvw",
    thumb: "/shorts/light-bulb.jpg",
    title: "AI picked my light bulb",
    result: "One photo of the shelf. Right bulb, one trip.",
  },
  {
    url: "https://www.youtube.com/shorts/89lvJ2LH82g",
    thumb: "/shorts/grocery-70.jpg",
    title: "AI did my Thanksgiving shopping",
    result: "$70 cart, zero aisles.",
  },
  {
    url: "https://www.youtube.com/shorts/3lNz3nVzcwo",
    thumb: "/shorts/store-blocked.jpg",
    title: "The store blocked my AI",
    result: "So I switched to plan B: Instacart.",
  },
  {
    url: "https://www.youtube.com/shorts/joJnlj0cleI",
    thumb: "/shorts/free-meta-ai.jpg",
    title: "Get Meta's free AI in 3 steps",
    result: "Free. Logs in with Facebook.",
  },
];

const FOLLOW = [
  { name: "YOUTUBE", url: "https://www.youtube.com/@AIforRestofUswithMike" },
  { name: "FACEBOOK", url: "https://www.facebook.com/61597163286619" },
];

const COMPANIES = [
  "Oracle / FatWire",
  "Sun Microsystems",
  "IBM",
  "Hallmark Channel",
  "Barclays",
  "Amgen",
];

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ subscribed?: string }>;
}) {
  const { subscribed } = await searchParams;
  const state = readSubscribeState(subscribed);

  return (
    <Shell>
      <SiteHeader />

      {/* ------------------------------------------------------ hero */}
      <section className="pt-14 pb-10">
        <Wrap className="flex flex-wrap gap-12 items-start">
          <div className="grow min-w-0 basis-[460px]">
            <div className="mb-5">
              <Eyebrow>MICHAEL RODRIGUEZ · DENVER, CO</Eyebrow>
            </div>

            <h1 className="font-head text-[clamp(44px,8vw,72px)] leading-[0.96] font-extrabold tracking-[-0.035em] mb-6">
              AI for the
              <br />
              <span className="inline-block bg-orange text-white px-3.5 pt-0.5 pb-1.5 mt-2">
                Rest of Us
              </span>
            </h1>

            <p className="text-[21px] leading-[1.5] text-ink-5 max-w-[30em] mb-7">
              I find the busywork in your week and hand it to AI. No jargon, no
              hype — just the tools that actually give you your Thursday back.
            </p>

            <p className="text-base leading-[1.65] text-ink-3 max-w-[34em] border-l-[3px] border-orange pl-4 mb-8">
              In 1998 I was building content management systems for Sun and IBM.
              I watched the internet change everything. Now AI is doing it
              again, and I&apos;m figuring it out in public so you don&apos;t get
              left behind.
            </p>

            <div className="flex flex-wrap gap-3.5 items-center">
              <Btn href="/15-hour-checklist">▶ START WITH THE FREE CHECKLIST</Btn>
              <Btn href="https://www.youtube.com/@AIforRestofUswithMike" variant="paper" external>
                WATCH THIS WEEK&apos;S VIDEO
              </Btn>
            </div>

            <a
              href={LATEST_VIDEO.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 block max-w-[380px] no-underline transition-transform duration-75 active:translate-x-[2px] active:translate-y-[2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
            >
              <div className="relative aspect-video border-2 border-ink shadow-[6px_6px_0_#1a1a17] overflow-hidden bg-panel">
                <Image
                  src={LATEST_VIDEO.thumb}
                  alt={LATEST_VIDEO.title}
                  fill
                  sizes="380px"
                  className="object-cover"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 m-auto w-16 h-16 flex items-center justify-center bg-orange text-white text-2xl border-2 border-ink shadow-[4px_4px_0_#1a1a17] transition-transform group-hover:scale-110"
                >
                  ▶
                </span>
              </div>
              <div className="mt-3.5 font-label text-sm font-semibold tracking-[0.05em] text-ink group-hover:text-orange">
                WATCH THIS WEEK&apos;S VIDEO →
              </div>
            </a>
          </div>

          <div className="grow-0 shrink basis-[330px] min-w-0 w-full">
            <div className="border-2 border-ink shadow-[8px_8px_0_#1a1a17] bg-panel">
              <PanelBar name="MROD.JPG" right="DENVER, CO" />
              <div className="relative w-full h-[420px]">
                <Image
                  src="/mrod-hero.jpg"
                  alt="Michael Rodriguez at his desk in Denver, coffee in hand"
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 400px"
                  className="object-cover object-top scale-x-[-1]"
                />
              </div>
            </div>
            <p className="mt-4.5 font-label text-xs leading-[1.8] tracking-[0.04em] text-ink-3">
              Michael Rodriguez
            </p>
          </div>
        </Wrap>
      </section>

      {/* ------------------------------------------------ proof strip */}
      <section className="pb-16">
        <Wrap>
          <div className="border-y-2 border-ink grid grid-cols-1 sm:grid-cols-3">
            {PROOF.map((stat, i) => (
              <div key={stat.label} className={`py-6 ${PROOF_CELL[i]}`}>
                <Stat
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      {/* ---------------------------------------------------- shorts */}
      <section id="shorts" className="pb-[72px] scroll-mt-8">
        <Wrap>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-head text-[34px] font-extrabold tracking-[-0.025em] mb-2">
                Real tasks, 30 seconds each.
              </h2>
              <p className="text-[17px] text-ink-3 max-w-[40em]">
                Everyday jobs I handed to AI, and what actually happened.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-label text-[11px] tracking-[0.12em] text-ink-3 mr-1">
                FOLLOW
              </span>
              {FOLLOW.map((f) => (
                <a
                  key={f.name}
                  href={f.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-xs font-semibold tracking-[0.08em] text-ink no-underline border-2 border-ink bg-paper-2 px-3 py-2 shadow-[3px_3px_0_#1a1a17] hover:bg-orange hover:text-white transition-transform duration-75 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
                >
                  {f.name} ↗
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {SHORTS.map((s) => (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block min-w-0 no-underline transition-transform duration-75 active:translate-x-[2px] active:translate-y-[2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
              >
                <div className="relative aspect-[9/16] border-2 border-ink shadow-[5px_5px_0_#1a1a17] overflow-hidden bg-panel">
                  <Image
                    src={s.thumb}
                    alt={s.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 260px"
                    className="object-cover"
                  />
                  <span
                    aria-hidden
                    className="absolute right-2.5 bottom-2.5 w-11 h-11 flex items-center justify-center bg-orange text-white text-lg border-2 border-ink shadow-[3px_3px_0_#1a1a17] transition-transform group-hover:scale-110"
                  >
                    ▶
                  </span>
                </div>
                <div className="mt-3.5 font-head text-[17px] leading-[1.2] font-bold tracking-[-0.01em] text-ink group-hover:text-orange">
                  {s.title}
                </div>
                <div className="mt-1 text-[14px] leading-[1.45] text-ink-3">
                  {s.result}
                </div>
              </a>
            ))}
          </div>
        </Wrap>
      </section>

      {/* ----------------------------------------------- three doors */}
      <section id="learn" className="pb-[72px] scroll-mt-8">
        <Wrap>
          <h2 className="font-head text-[34px] font-extrabold tracking-[-0.025em] mb-2">
            Pick a door.
          </h2>
          <p className="text-[17px] text-ink-3 max-w-[44em] mb-8">
            Learn it, use what I&apos;ve built, or hand me your week and
            I&apos;ll find the hours.
          </p>

          <div className="flex flex-wrap gap-6 items-stretch">
            {/* 01 — learn */}
            <article className="grow basis-[320px] min-w-0 border-2 border-ink shadow-[6px_6px_0_#1a1a17] bg-paper-2 flex flex-col">
              <DoorTag n="01" name="LEARN" tone="live" />
              <div className="p-6 flex flex-col gap-4 grow">
                <h3 className="font-head text-[26px] font-bold tracking-[-0.02em]">
                  Catch up in ten minutes a week
                </h3>
                <a
                  href="https://www.youtube.com/@AIforRestofUswithMike"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border-2 border-ink bg-panel px-4 py-3.5 no-underline hover:opacity-90"
                >
                  <div className="font-label text-[11px] tracking-[0.12em] text-panel-text-3 mb-2">
                    ON THE CHANNEL
                  </div>
                  <div className="font-label text-sm leading-[1.55] text-paper">
                    AI bookkeeping: a year of books in under an hour
                    <br />
                    <span className="text-panel-text-3">
                      — @AIforRestofUswithMike · no jargon
                    </span>
                  </div>
                </a>
                <p className="text-[15px] leading-[1.6] text-ink-4">
                  One tool, one task, ten minutes. Plus the Friday email with
                  the one thing worth your attention.
                </p>
                <span className="grow" />
                <TextLink href="/#newsletter" tone="live">
                  WATCH + SUBSCRIBE →
                </TextLink>
              </div>
            </article>

            {/* 02 — use */}
            <article className="grow basis-[320px] min-w-0 border-2 border-ink shadow-[6px_6px_0_#1a1a17] bg-paper-2 flex flex-col">
              <DoorTag n="02" name="USE" tone="orange" />
              <div className="p-6 flex flex-col gap-4 grow">
                <h3 className="font-head text-[26px] font-bold tracking-[-0.02em]">
                  The App Lab
                </h3>
                <div className="flex flex-col gap-2">
                  <a href="https://c-money.app" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 border-2 border-ink bg-paper px-3 py-2.5 hover:bg-paper-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange">
                    <Chip status="LIVE" />
                    <span className="text-sm font-medium grow">
                      Contractor Money
                    </span>
                    <span className="font-label text-xs text-ink-3">
                      jobs + invoices
                    </span>
                  </a>
                  <a href="https://instack.app" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 border-2 border-ink bg-paper px-3 py-2.5 hover:bg-paper-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange">
                    <Chip status="BETA" />
                    <span className="text-sm font-medium grow">
                      The Income Stack
                    </span>
                    <span className="font-label text-xs text-ink-3">
                      retirement
                    </span>
                  </a>
                  <div className="flex items-center gap-2.5 border-2 border-dashed border-rule-dashed bg-paper px-3 py-2.5">
                    <Chip status="IDEA" />
                    <span className="text-sm font-medium grow">
                      Money Miles
                    </span>
                    <span className="font-label text-xs text-ink-3">
                      IRS mileage log
                    </span>
                  </div>
                </div>
                <p className="text-[15px] leading-[1.6] text-ink-4">
                  Everything I build, in public, with what it saves in dollars
                  or hours printed on the box.
                </p>
                <span className="grow" />
                <TextLink href="/app-lab">OPEN THE LAB →</TextLink>
              </div>
            </article>

            {/* 03 — hire */}
            <article className="grow basis-[320px] min-w-0 border-2 border-ink shadow-[6px_6px_0_#1a1a17] bg-paper-2 flex flex-col">
              <DoorTag n="03" name="HIRE" tone="idea" />
              <div className="p-6 flex flex-col gap-4 grow">
                <h3 className="font-head text-[26px] font-bold tracking-[-0.02em]">
                  Time &amp; money saved, or it&apos;s free
                </h3>
                <div className="font-label text-[12px] tracking-[0.1em] text-ink-3 -mt-2">
                  ONE AFTERNOON · $750 FLAT · 4 SEATS A MONTH
                </div>
                <p className="text-[15px] leading-[1.6] text-ink-4">
                  Give me one afternoon. I sit with your actual week, find the
                  work that repeats, and build the fix while you watch. You
                  leave with something running — not a report.
                </p>
                <div className="flex flex-col gap-2 font-label text-[13px] text-ink-2">
                  <div className="flex items-center gap-[9px]">
                    <Square tone="idea" size={8} />
                    The quoting and the invoicing
                  </div>
                  <div className="flex items-center gap-[9px]">
                    <Square tone="idea" size={8} />
                    The follow-up nobody gets to
                  </div>
                  <div className="flex items-center gap-[9px]">
                    <Square tone="idea" size={8} />
                    The report you rebuild every month
                  </div>
                </div>
                <p className="text-[15px] leading-[1.6] text-ink-4">
                  Any business, any industry. If you don&apos;t walk away with
                  time back every week, you don&apos;t pay.
                </p>
                <span className="grow" />
                <TextLink href="/audit" tone="idea">
                  SEE HOW IT WORKS →
                </TextLink>
              </div>
            </article>
          </div>
        </Wrap>
      </section>

      {/* ------------------------------------------------ credibility */}
      <section className="pb-[72px]">
        <Wrap>
          <div className="border-2 border-ink bg-paper-2 px-8 py-7">
            <div className="font-label text-xs tracking-[0.14em] text-ink-3 mb-5">
              WHERE I&apos;VE WORKED — 1998 TO TODAY
            </div>
            <div className="flex flex-wrap gap-x-10 gap-y-3.5 items-baseline">
              {COMPANIES.map((name) => (
                <span
                  key={name}
                  className="font-head text-[22px] font-bold tracking-[-0.01em] text-ink-2"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </Wrap>
      </section>

      {/* ------------------------------------------------ lead magnet */}
      <section id="newsletter" className="pb-[72px] scroll-mt-8">
        <Wrap>
          <div className="border-2 border-ink shadow-[10px_10px_0_#a33e17] bg-panel">
            <PanelBar
              name="15-HOUR-CHECKLIST"
              right="FREE · 8 QUESTIONS · 4 MINUTES"
            />
            <div className="p-6 sm:p-10 flex flex-wrap gap-10 items-start">
              <div className="grow min-w-0 basis-[420px]">
                <h2 className="font-head text-[clamp(32px,5vw,42px)] leading-[1.04] font-extrabold tracking-[-0.03em] text-panel-text mb-4">
                  The 15-Hour Checklist
                </h2>
                <p className="text-lg leading-[1.55] text-panel-text-2 max-w-[30em] mb-6">
                  Eight questions about how your week actually runs. You get
                  back your own list — the work that repeats, what a machine
                  should take over, and the one thing to keep doing yourself.
                  Print it or have it emailed.
                </p>
                <Btn href="/15-hour-checklist" variant="orange">
                  START THE FREE CHECKLIST
                </Btn>

                <div className="mt-8 pt-7 border-t-2 border-panel-line">
                  <p className="font-label text-[11px] tracking-[0.12em] text-panel-text-3 mb-3.5">
                    OR JUST THE WEEKLY EMAIL
                  </p>
                  <SignupForm
                    id="home-email"
                    source="homepage"
                    next="/?subscribed=1#newsletter"
                    state={state}
                    label="SIGN ME UP"
                  />
                  <p className="mt-3.5 font-label text-xs text-panel-text-3">
                    One email a week. Unsubscribe whenever. No sales call.
                  </p>
                </div>
              </div>

              <div className="grow-0 shrink basis-[240px] min-w-0 w-full border-2 border-panel-line p-5">
                <div className="font-label text-[11px] tracking-[0.12em] text-panel-text-3 mb-3.5">
                  INSIDE
                </div>
                <div className="flex flex-col gap-2.5 font-label text-[13px] leading-[1.5] text-[#d8d1c5]">
                  {[
                    "Every task in your week that repeats",
                    "The hours each one costs you",
                    "What to hand over first, and how",
                    "The one to never hand over",
                  ].map((line) => (
                    <div key={line} className="flex gap-2.5">
                      <span className="mt-1">
                        <Square tone="lit" />
                      </span>
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Wrap>
      </section>

      <SiteFooter home />
    </Shell>
  );
}
