import { type ReactNode, useRef } from "react";
import { MotionConfig, motion, useScroll, useTransform } from "framer-motion";
import { cn } from "./utils/cn";

const chapters = [
  { id: "problem", label: "Problem" },
  { id: "strategy", label: "Strategy" },
  { id: "identity", label: "Identity" },
  { id: "website", label: "Website" },
  { id: "architecture", label: "Architecture" },
  { id: "outcome", label: "Outcome" },
];

const strategy = [
  {
    number: "01",
    title: "Audience understanding",
    copy: "Enterprise buyers needed evidence, not energy. The system had to reassure legal, finance, and operations in the same glance.",
  },
  {
    number: "02",
    title: "Investor perception",
    copy: "The homepage and deck had to share one voice: calm, disciplined, and capable of scale without looking over-designed.",
  },
  {
    number: "03",
    title: "Fintech positioning",
    copy: "We traded jargon for proof. The brand would communicate outcomes, reliability, and operational clarity before it spoke about features.",
  },
  {
    number: "04",
    title: "Emotional direction",
    copy: "The identity was shaped to feel human, tactile, and editorial. Premium, but never cold. Modern, but never synthetic.",
  },
];

const outcomes = [
  { value: "+42%", label: "Investor engagement" },
  { value: "+31%", label: "Demo conversions" },
  { value: "2.1x", label: "Clearer onboarding" },
  { value: "92%", label: "Stronger trust recall" },
];

/* ─── Brand mark ──────────────────────────────────────────── */
function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/6 shadow-[0_20px_60px_rgba(0,0,0,0.22)] backdrop-blur-sm">
        <svg viewBox="0 0 32 32" className="h-5 w-5 text-current" fill="none" aria-hidden="true">
          <path d="M8 24V8l8 8 8-8v16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="leading-none">
        <div className="font-display text-xl tracking-[0.18em]">Morrow</div>
        <div className="mt-1 text-[10px] uppercase tracking-[0.32em] text-white/55">Case study</div>
      </div>
    </div>
  );
}

/* ─── Scroll-reveal wrapper ───────────────────────────────── */
function Reveal({
  children,
  className,
  delay = 0,
  amount = 0.28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ─── Section heading ─────────────────────────────────────── */
function SectionHeading({
  number,
  label,
  title,
  copy,
  tone = "light",
}: {
  number: string;
  label: string;
  title: string;
  copy: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    /* min-w-0 prevents grid blowout */
    <div className="min-w-0 space-y-6">
      <div className={cn("text-[10px] uppercase tracking-[0.36em]", dark ? "text-white/52" : "text-black/48")}>
        {number} / {label}
      </div>
      <div
        className={cn(
          "w-full break-words text-balance font-display leading-[1.04]",
          /* clamp: controlled range — dramatic but never exceeds container */
          "text-[clamp(1.85rem,3.6vw,3.8rem)]",
          dark ? "text-[#f7f0e8]" : "text-[#1b1816]",
        )}
      >
        {title}
      </div>
      <p
        className={cn(
          "max-w-prose text-pretty text-[clamp(0.97rem,1.25vw,1.08rem)] leading-[1.85]",
          dark ? "text-white/70" : "text-[#584f47]",
        )}
      >
        {copy}
      </p>
    </div>
  );
}

/* ─── Mockup frame ────────────────────────────────────────── */
function MockupFrame({
  title,
  caption,
  className,
  children,
  tone = "light",
}: {
  title: string;
  caption: string;
  className?: string;
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <motion.article
      whileHover={{ y: -5, scale: 1.008 }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      className={cn(
        "group relative overflow-hidden rounded-[1.8rem] border shadow-[0_24px_80px_rgba(15,18,23,0.18)]",
        dark ? "border-white/10 bg-[#1c1816] text-[#f6efe7]" : "border-black/8 bg-[#f6f0e6] text-[#1b1816]",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(199,151,103,0.08),transparent_36%)] opacity-80" />
      {/* pb-14 leaves generous room for the absolute caption bar */}
      <div className="relative flex h-full min-w-0 flex-col pb-14 p-5">{children}</div>
      <div
        className={cn(
          "pointer-events-none absolute inset-x-5 bottom-5 flex items-center justify-between gap-2 border-t pt-2.5 text-[9px] uppercase tracking-[0.24em]",
          dark ? "border-white/10 text-white/42" : "border-black/10 text-black/42",
        )}
      >
        <span className="truncate">{title}</span>
        <span className="shrink-0">{caption}</span>
      </div>
    </motion.article>
  );
}

/* ─── Logo / brand system panel ──────────────────────────── */
function LogoSystem() {
  const swatches = [
    ["#f6efe6", "Cream"],
    ["#1d1917", "Charcoal"],
    ["#707da7", "Indigo"],
    ["#94a79b", "Sage"],
    ["#d78a74", "Coral"],
    ["#b88a51", "Amber"],
  ];

  return (
    <div className="space-y-5 rounded-[2rem] border border-white/10 bg-white/6 p-5 backdrop-blur-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 space-y-3">
          <div className="text-[10px] uppercase tracking-[0.32em] text-white/50">Primary logo</div>
          <div className="font-display text-3xl tracking-[0.14em] sm:text-4xl">Morrow</div>
          <p className="text-sm leading-7 text-white/68">
            Built for a fintech founder who needed the brand to feel as composed as the business became.
          </p>
        </div>
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.25rem] border border-white/10 bg-white/8 text-white/90">
          <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
            <path d="M8 22V10l8 9 8-9v12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <div className="grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-3">
        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-white/42">Type</div>
          <div className="mt-2 font-display text-xl">Space Grotesk</div>
          <p className="mt-1 text-sm text-white/56">Wider scale for authority and calm.</p>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-white/42">Spacing</div>
          <div className="mt-2 text-lg">12 / 24 / 40 / 72</div>
          <p className="mt-1 text-sm text-white/56">A measured rhythm for editorial layouts.</p>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-white/42">Motion</div>
          <div className="mt-2 text-lg">Slow, precise</div>
          <p className="mt-1 text-sm text-white/56">Reveal, parallax, and soft hover transitions.</p>
        </div>
      </div>

      <div className="space-y-2 pt-1">
        <div className="text-[10px] uppercase tracking-[0.3em] text-white/42">Color system</div>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {swatches.map(([color, label]) => (
            <div key={label} className="min-w-0 space-y-1.5">
              <div className="h-8 rounded-[0.7rem] border border-white/12" style={{ backgroundColor: color }} />
              <div className="truncate text-[9px] uppercase tracking-[0.22em] text-white/48 leading-none">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Mockup inner content ────────────────────────────────── */
function PitchDeckMockup() {
  return (
    <div className="flex min-w-0 flex-1 flex-col justify-between rounded-[1.25rem] bg-[linear-gradient(160deg,#231f1c_0%,#171412_100%)] p-5 text-[#f7efe6]">
      <div className="flex items-start justify-between gap-2 text-[10px] uppercase tracking-[0.3em] text-white/48">
        <span>Investor deck</span>
        <span className="shrink-0">Series A</span>
      </div>
      <div className="space-y-3">
        <div className="font-display text-[clamp(1.5rem,2vw,2.4rem)] leading-[0.95] tracking-[0.08em]">Morrow</div>
        <div className="text-[13px] leading-[1.7] text-white/70">
          Reframing the company around trust, scale, and premium enterprise readiness.
        </div>
      </div>
      <div className="space-y-3">
        <div className="h-px bg-white/10" />
        <div className="flex items-end gap-2">
          <div className="h-12 w-1.5 shrink-0 rounded-full bg-[#c78a72]" />
          <div className="h-9 w-1.5 shrink-0 rounded-full bg-[#6f7ca5]" />
          <div className="h-14 w-1.5 shrink-0 rounded-full bg-[#95aa9b]" />
          <div className="h-7 w-1.5 shrink-0 rounded-full bg-[#c69a5b]" />
          <p className="ml-auto max-w-[10rem] text-right text-[11px] leading-5 text-white/55">
            A visual language that holds the room before the numbers do.
          </p>
        </div>
      </div>
    </div>
  );
}

function MobileMockup() {
  return (
    <div className="flex min-w-0 flex-1 flex-col rounded-[1.25rem] border border-black/8 bg-[#f6f1e8] p-3 text-[#1b1816]">
      <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-black/10" />
      <div className="flex-1 overflow-hidden rounded-[1.1rem] bg-[linear-gradient(160deg,#1f1a18_0%,#24211f_100%)] p-4 text-[#f7efe6] shadow-[0_16px_40px_rgba(15,17,19,0.22)]">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-white/44">
          <span>Morrow Pay</span>
          <span>08:42</span>
        </div>
        <div className="mt-4 space-y-1">
          <div className="text-[9px] uppercase tracking-[0.24em] text-white/42">Current balance</div>
          <div className="font-display text-2xl leading-snug">$128,420</div>
          <p className="text-[13px] leading-[1.5] text-white/64">Calm, legible finance for founders on the move.</p>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 text-[13px]">
          <div className="min-w-0 rounded-[0.8rem] bg-white/8 px-2.5 py-2.5">
            <div className="truncate text-[9px] uppercase tracking-[0.2em] text-white/42">Incoming</div>
            <div className="mt-1 font-medium">$48,200</div>
          </div>
          <div className="min-w-0 rounded-[0.8rem] bg-white/8 px-2.5 py-2.5">
            <div className="truncate text-[9px] uppercase tracking-[0.2em] text-white/42">Available</div>
            <div className="mt-1 font-medium">$79,315</div>
          </div>
        </div>
        <div className="mt-4 space-y-1.5 rounded-[0.9rem] bg-white/6 p-2.5 text-[13px]">
          <div className="flex items-center justify-between gap-2 border-b border-white/8 pb-1.5 text-white/72">
            <span className="truncate">Payroll</span>
            <span className="shrink-0">Approved</span>
          </div>
          <div className="flex items-center justify-between gap-2 border-b border-white/8 pb-1.5 text-white/72">
            <span className="truncate">Vendor transfer</span>
            <span className="shrink-0">Processing</span>
          </div>
          <div className="flex items-center justify-between gap-2 text-white/72">
            <span className="truncate">Vendor payment</span>
            <span className="shrink-0">Scheduled</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardMockup() {
  return (
    <div className="flex min-w-0 flex-1 flex-col rounded-[1.25rem] bg-[linear-gradient(160deg,#181614_0%,#231f1c_100%)] p-5 text-[#f7f0e8]">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-white/44">
        <span className="truncate pr-2">Analytics dashboard</span>
        <span className="shrink-0">Enterprise</span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          ["$4.2m", "Volume"],
          ["99.97%", "Uptime"],
          ["18", "Pilots"],
        ].map(([value, label]) => (
          <div key={label} className="min-w-0 rounded-[0.9rem] border border-white/10 bg-white/6 px-2.5 py-2.5">
            <div className="font-display text-base leading-snug">{value}</div>
            <div className="mt-1 truncate text-[9px] uppercase tracking-[0.2em] text-white/42">{label}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex-1 rounded-[1.1rem] border border-white/10 bg-white/5 p-4">
        <div className="flex items-end gap-1.5 h-20">
          {[32, 54, 38, 66, 48, 72, 58, 80].map((height, index) => (
            <div
              key={height}
              className={cn(
                "w-full rounded-t-sm",
                index % 3 === 0 ? "bg-[#d78a74]" : index % 3 === 1 ? "bg-[#6f7ca5]" : "bg-[#95aa9b]",
              )}
              style={{ height: `${(height / 80) * 100}%` }}
            />
          ))}
        </div>
        <div className="mt-3 space-y-1.5 text-[13px] text-white/66">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-1.5">
            <span className="truncate">Enterprise accounts</span>
            <span className="shrink-0">+22%</span>
          </div>
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-1.5">
            <span className="truncate">Activation flow</span>
            <span className="shrink-0">93%</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="truncate">Risk review time</span>
            <span className="shrink-0">−36%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function BusinessCardMockup() {
  return (
    <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-[1.25rem] bg-[#eae3d7] text-[#171512]">
      {/* stacked cards — absolute positioning relative to this container */}
      <div className="absolute left-1/2 top-1/2 h-28 w-48 -translate-x-1/2 -translate-y-1/2 -rotate-6 rounded-[1.1rem] bg-[#1c1715] shadow-[0_20px_40px_rgba(18,14,11,0.24)]" />
      <div className="relative h-28 w-48 rotate-[8deg] rounded-[1.1rem] border border-black/10 bg-[#f9f5ef] p-4 shadow-[0_20px_40px_rgba(18,14,11,0.14)]">
        <div className="text-[10px] uppercase tracking-[0.3em] text-black/40">Founder card</div>
        <div className="mt-4 font-display text-xl tracking-[0.1em]">Morrow</div>
        <div className="mt-2 text-sm text-black/68">Nadia Rahman</div>
        <div className="mt-1 text-[10px] uppercase tracking-[0.26em] text-black/38">Founder / CEO</div>
      </div>
    </div>
  );
}

function SocialBannerMockup() {
  return (
    <div className="flex min-w-0 flex-1 flex-col justify-between rounded-[1.25rem] bg-[linear-gradient(140deg,#727ea5_0%,#39425a_100%)] p-5 text-[#f7f2ea]">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-white/40">
        <span>Social banner</span>
        <span>LinkedIn</span>
      </div>
      <div className="space-y-3">
        <div className="font-display text-[clamp(1.15rem,1.6vw,1.7rem)] leading-[1.12]">
          A premium brand for a more demanding market.
        </div>
        <p className="text-[13px] leading-[1.7] text-white/70">
          Designed to carry founder updates, hiring momentum, and investor confidence.
        </p>
      </div>
      <div className="flex items-end justify-between">
        <div className="space-y-1 text-[10px] uppercase tracking-[0.26em] text-white/46">
          <div>Morrow</div>
          <div>Series A fintech</div>
        </div>
        <div className="flex gap-2">
          <div className="h-7 w-7 rounded-full bg-[#d78a74]/80" />
          <div className="h-7 w-7 rounded-full bg-[#95aa9b]/80" />
          <div className="h-7 w-7 rounded-full bg-[#c69a5b]/80" />
        </div>
      </div>
    </div>
  );
}

function AnnouncementGraphic() {
  return (
    <div className="flex min-w-0 flex-1 flex-col justify-between rounded-[1.25rem] border border-black/8 bg-[linear-gradient(155deg,#f7efe4_0%,#e9ddd0_100%)] p-5 text-[#191614]">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-black/40">
        <span>Launch graphic</span>
        <span>Product update</span>
      </div>
      <div className="space-y-3">
        <div className="text-[10px] uppercase tracking-[0.3em] text-black/40">New system release</div>
        <div className="font-display text-[clamp(1.15rem,1.6vw,1.7rem)] leading-[1.12]">
          Built for trust at enterprise scale.
        </div>
        <div className="text-[13px] leading-[1.7] text-black/62">
          The new visual language introduced clarity, warmth, and a stronger sense of momentum.
        </div>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        <div className="h-10 rounded-[0.7rem] bg-[#1e1a18]" />
        <div className="h-10 rounded-[0.7rem] bg-[#707da7]" />
        <div className="h-10 rounded-[0.7rem] bg-[#94a79b]" />
        <div className="h-10 rounded-[0.7rem] bg-[#d78a74]" />
      </div>
    </div>
  );
}

/* ─── Website preview ─────────────────────────────────────── */
function WebsitePreview() {
  const sections = [
    {
      title: "Cinematic hero",
      copy: "One strong statement, one calm supporting line, one clear action. The opening establishes trust before anything else.",
      tone: "bg-[#1f1a18] text-[#f8f0e8]",
      accent: "bg-[#d78a74]",
    },
    {
      title: "Trust statistics",
      copy: "Proof appears early, not buried below the fold. The numbers are restrained and specific.",
      tone: "bg-[#efe6d9] text-[#1b1715]",
      accent: "bg-[#707da7]",
    },
    {
      title: "Platform ecosystem",
      copy: "The product is presented as a system of connected capabilities instead of isolated feature blocks.",
      tone: "bg-[#f7f0e8] text-[#1b1715]",
      accent: "bg-[#94a79b]",
    },
    {
      title: "Feature storytelling",
      copy: "Each feature ties back to business outcomes. No jargon. No page furniture.",
      tone: "bg-[#e8eef2] text-[#151514]",
      accent: "bg-[#b88a51]",
    },
    {
      title: "Onboarding clarity",
      copy: "A simple three-step journey reduces cognitive load and shortens the path to activation.",
      tone: "bg-[#f7ede4] text-[#1b1715]",
      accent: "bg-[#d78a74]",
    },
    {
      title: "Investor confidence",
      copy: "The copy speaks to durability, discipline, and market fit so the story feels fundable.",
      tone: "bg-[#20201f] text-[#f7efe6]",
      accent: "bg-[#c69a5b]",
    },
    {
      title: "Testimonials",
      copy: "Social proof is concise and credible, framed like a recommendation rather than a marketing block.",
      tone: "bg-[#f5f0e7] text-[#171614]",
      accent: "bg-[#94a79b]",
    },
    {
      title: "Enterprise integrations",
      copy: "The integrations section visualizes compatibility without clutter or badge overload.",
      tone: "bg-[#e7eceb] text-[#161614]",
      accent: "bg-[#707da7]",
    },
  ];

  return (
    <div className="overflow-hidden rounded-[2rem] border border-black/10 bg-[#f6f0e7] p-4 shadow-[0_24px_90px_rgba(10,11,14,0.14)]">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-black/8 px-2 pb-4">
        <span className="h-3 w-3 shrink-0 rounded-full bg-black/15" />
        <span className="h-3 w-3 shrink-0 rounded-full bg-black/15" />
        <span className="h-3 w-3 shrink-0 rounded-full bg-black/15" />
        <div className="ml-3 min-w-0 flex-1 truncate rounded-full border border-black/8 bg-white/80 px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-black/38">
          morrow.com
        </div>
      </div>

      <div className="mt-4 space-y-3 rounded-[1.6rem] border border-black/8 bg-white/72 p-3 backdrop-blur-sm">
        {sections.map((section, index) => (
          <div
            key={section.title}
            className={cn(
              "flex min-w-0 flex-col gap-2 rounded-[1.2rem] p-3 sm:flex-row sm:gap-4 sm:p-4",
              section.tone,
              index === 0 ? "shadow-[0_12px_32px_rgba(19,17,18,0.12)]" : "",
            )}
          >
            <div className="flex shrink-0 items-start gap-3">
              <div className={cn("mt-1 h-8 w-1.5 shrink-0 rounded-full", section.accent)} />
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-[0.28em] opacity-55">0{index + 1}</div>
                <div className="mt-1.5 font-display text-[clamp(0.85rem,1.1vw,1.05rem)]">{section.title}</div>
              </div>
            </div>
            <div className="min-w-0 flex-1 text-sm leading-7 opacity-70">{section.copy}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Content architecture ────────────────────────────────── */
function ContentArchitecture() {
  const before = ["About", "Product", "Blog", "Contact"];
  const after = ["Home", "Platform", "Security", "Use cases", "Investors", "Company", "Book demo"];

  return (
    <div className="overflow-hidden rounded-[2rem] border border-black/10 bg-[#f4efe5] p-5 shadow-[0_20px_70px_rgba(16,18,19,0.12)]">
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Before */}
        <div className="rounded-[1.5rem] border border-black/8 bg-white/66 p-5">
          <div className="text-[10px] uppercase tracking-[0.32em] text-black/42">Before</div>
          <div className="mt-4 space-y-3 opacity-75">
            {before.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="h-px flex-1 bg-black/10" />
                <div className="shrink-0 rounded-full border border-black/10 px-4 py-2 text-sm text-black/64">{item}</div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm leading-7 text-black/56">
            The original flow tried to explain everything at once and left no clear path to trust or conversion.
          </p>
        </div>

        {/* After */}
        <div className="rounded-[1.5rem] border border-black/8 bg-[#1d1917] p-5 text-[#f7f0e7]">
          <div className="text-[10px] uppercase tracking-[0.32em] text-white/42">After</div>
          <div className="mt-4 flex flex-wrap gap-2">
            {after.map((item, index) => (
              <div
                key={item}
                className={cn(
                  "rounded-full px-4 py-2 text-sm",
                  index === after.length - 1 ? "bg-[#d78a74] text-[#161412]" : "bg-white/7 text-white/72",
                )}
              >
                {item}
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-3 text-sm text-white/62 sm:grid-cols-2">
            {[
              ["Flow 01", "Hero claim", "A single narrative line framed the opportunity and the problem."],
              ["Flow 02", "Proof and context", "Trust signals moved above feature detail and below the promise."],
              ["Flow 03", "Enterprise fit", "Security, integrations, and team credibility were surfaced together."],
              ["Flow 04", "Conversion", "The CTA became the natural end point rather than a hard interruption."],
            ].map(([num, heading, body]) => (
              <div key={num} className="rounded-[1.2rem] bg-white/7 p-4">
                <div className="text-[10px] uppercase tracking-[0.28em] text-white/40">{num}</div>
                <div className="mt-2 font-medium text-white/84">{heading}</div>
                <p className="mt-2 leading-6">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── App ─────────────────────────────────────────────────── */
function App() {
  const heroRef = useRef<HTMLElement | null>(null);
  const outcomeRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const { scrollYProgress: outcomeProgress } = useScroll({
    target: outcomeRef,
    offset: ["start end", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const outcomeY = useTransform(outcomeProgress, [0, 1], [-40, 40]);
  const outcomeScale = useTransform(outcomeProgress, [0, 1], [1.04, 1.1]);

  return (
    <MotionConfig reducedMotion="user">
      {/* overflow-x-hidden at root prevents any stray element from widening the viewport */}
      <main className="overflow-x-hidden bg-[#141210] text-[#181614]">
        {/* Scroll progress bar */}
        <motion.div
          aria-hidden="true"
          className="fixed left-0 top-0 z-50 h-[2px] origin-left bg-[linear-gradient(90deg,#d78a74_0%,#707da7_52%,#94a79b_100%)]"
          style={{ scaleX: scrollYProgress }}
        />

        {/* ── Hero ──────────────────────────────────────────── */}
        <section
          ref={heroRef}
          id="top"
          className="relative isolate flex min-h-screen flex-col bg-[#151311] text-[#f7efe6]"
          style={{ clipPath: "inset(0)" }}
        >
          <motion.img
            src="/images/hero-fintech.jpg"
            alt="Cinematic fintech brand transformation scene"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ y: heroY, scale: heroScale }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(11,10,10,0.90)_0%,rgba(22,19,17,0.72)_52%,rgba(27,25,23,0.30)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_18%,rgba(128,140,179,0.18),transparent_24%),radial-gradient(circle_at_20%_72%,rgba(215,138,116,0.14),transparent_22%)]" />

          <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-6 sm:px-10 lg:px-12">
            {/* Header nav */}
            <header className="flex items-center justify-between gap-6 border-b border-white/10 pb-5">
              <BrandMark />
              <nav className="hidden items-center gap-6 text-[10px] uppercase tracking-[0.34em] text-white/50 lg:flex">
                {chapters.map((chapter) => (
                  <a
                    key={chapter.id}
                    href={`#${chapter.id}`}
                    className="transition-colors duration-300 hover:text-white/85"
                  >
                    {chapter.label}
                  </a>
                ))}
              </nav>
            </header>

            {/* Hero body — two columns at lg, stacked below */}
            <div className="flex flex-1 items-end pb-10 pt-10 sm:pb-12 sm:pt-12 lg:pt-16">
              <div className="grid w-full items-end gap-10 lg:grid-cols-[1fr_420px] lg:gap-12 xl:grid-cols-[1fr_460px]">

                {/* Left: headline + CTAs */}
                <Reveal className="min-w-0 space-y-6" delay={0.08} amount={0.45}>
                  <div className="text-[10px] uppercase tracking-[0.38em] text-white/44">
                    Series A fintech founder case study
                  </div>
                  <h1 className="text-balance font-display text-[clamp(2.6rem,4.8vw,5.4rem)] leading-[1.02] tracking-[-0.04em]">
                    The product matured. The brand never did.
                  </h1>
                  <p className="max-w-[52ch] text-pretty text-[clamp(0.97rem,1.2vw,1.06rem)] leading-[1.85] text-white/72">
                    When Morrow raised Series A, the company had already outgrown its original identity. We rebuilt the visual system and digital presence from the ground up so the brand could carry enterprise trust, investor confidence, and the next stage of growth.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <motion.a
                      whileHover={{ y: -2 }}
                      href="#problem"
                      className="rounded-full bg-[#f7efe6] px-5 py-3 text-sm font-medium text-[#151311] transition-colors hover:bg-white"
                    >
                      Explore the transformation
                    </motion.a>
                    <motion.a
                      whileHover={{ y: -2 }}
                      href="#outcome"
                      className="rounded-full border border-white/18 bg-white/8 px-5 py-3 text-sm font-medium text-[#f7efe6] backdrop-blur-sm transition-colors hover:bg-white/12"
                    >
                      View final system
                    </motion.a>
                  </div>
                </Reveal>

                {/* Right: glass info card — fixed max-width so it never gets too narrow */}
                <Reveal className="w-full" delay={0.2} amount={0.42}>
                  <div className="rounded-[2rem] border border-white/10 bg-white/8 p-4 shadow-[0_30px_100px_rgba(0,0,0,0.3)] backdrop-blur-md">
                    <div className="space-y-4 rounded-[1.6rem] border border-white/10 bg-black/18 p-4">
                      {/* Top label */}
                      <div className="rounded-[1.1rem] bg-white/5 p-4">
                        <div className="text-[10px] uppercase tracking-[0.32em] text-white/44">Project focus</div>
                        <div className="mt-2 font-display text-xl leading-[1.1]">Trust, clarity, momentum.</div>
                        <p className="mt-2 text-sm leading-7 text-white/62">
                          A fintech rebrand shaped for boardrooms, demos, and the long tail of enterprise review.
                        </p>
                      </div>
                      {/* Two cells */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="min-w-0 rounded-[1.1rem] bg-[linear-gradient(155deg,rgba(255,255,255,0.15),rgba(255,255,255,0.04))] p-4">
                          <div className="text-[10px] uppercase tracking-[0.28em] text-white/42">Founder signal</div>
                          <div className="mt-2 text-sm leading-7 text-white/72">
                            The brand was rebuilt to feel like the company had already earned the next round.
                          </div>
                        </div>
                        <div className="min-w-0 rounded-[1.1rem] bg-[linear-gradient(155deg,rgba(255,255,255,0.15),rgba(255,255,255,0.04))] p-4">
                          <div className="text-[10px] uppercase tracking-[0.28em] text-white/42">Outcome</div>
                          <div className="mt-2 text-sm leading-7 text-white/72">
                            A premium identity that made the product feel more mature, credible, and investable.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>

              </div>
            </div>
          </div>
        </section>

        {/* ── Problem ───────────────────────────────────────── */}
        <section id="problem" className="bg-[#f5efe6] px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
              <Reveal className="min-w-0 space-y-8">
                <SectionHeading
                  number="01"
                  label="The founder's problem"
                  title="When the company evolved, the identity stayed behind."
                  copy="The startup had just crossed into a new phase: Series A, enterprise outreach, and a more demanding market. The original identity still felt functional, but it no longer expressed trust, sophistication, or the scale of the opportunity."
                />
                <div className="space-y-4 border-t border-black/10 pt-6">
                  {[
                    "Investors understood the product, but the brand felt generic and underpowered.",
                    "Enterprise buyers needed a stronger sense of security, restraint, and operational maturity.",
                    "The website lacked emotional weight, narrative structure, and a visual system that could stretch across every touchpoint.",
                  ].map((item) => (
                    <div key={item} className="flex gap-4 border-b border-black/8 pb-4 text-[1rem] leading-8 text-[#544b44] last:border-b-0 last:pb-0">
                      <div className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c28a73]" />
                      <p>{item}</p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.12} className="min-w-0 space-y-5">
                <div className="rounded-[2rem] border border-black/10 bg-[#e7dfd2] p-5 shadow-[0_24px_60px_rgba(20,18,16,0.1)]">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.32em] text-black/40">
                    <span>Before</span>
                    <span>Seed-stage presence</span>
                  </div>
                  <div className="mt-5 space-y-4 rounded-[1.5rem] border border-black/8 bg-[#f7f2e9] p-5">
                    <div className="h-8 w-3/5 rounded-full bg-black/10" />
                    <div className="h-4 w-4/5 rounded-full bg-black/8" />
                    <div className="h-4 w-2/3 rounded-full bg-black/8" />
                    <div className="mt-6 grid gap-3 sm:grid-cols-3">
                      <div className="h-16 rounded-[1rem] bg-black/6" />
                      <div className="h-16 rounded-[1rem] bg-black/6" />
                      <div className="h-16 rounded-[1rem] bg-black/6" />
                    </div>
                    <div className="mt-4 h-px bg-black/10" />
                    <div className="h-10 w-2/5 rounded-full bg-black/10" />
                  </div>
                </div>
                <div className="border-l border-black/12 pl-5 text-sm leading-7 text-[#5a524a]">
                  The visual language had not kept pace with the product story. The founder needed a brand that could speak calmly to skeptical buyers while still feeling ambitious enough for the boardroom.
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Strategy ──────────────────────────────────────── */}
        <section id="strategy" className="bg-[#201b18] px-6 py-24 text-[#f7efe6] sm:px-10 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
              <Reveal className="min-w-0 space-y-8">
                <SectionHeading
                  number="02"
                  label="Discovery and brand strategy"
                  title="Trust first. Innovation second. Elegance always."
                  copy="The strategy phase began with audience reality. We mapped what enterprise buyers needed to believe, what investors would read in under a minute, and how to avoid the generic fintech language that blurs most categories into one another."
                  tone="dark"
                />
                <div className="max-w-prose border-l border-white/10 pl-6 text-[1rem] leading-8 text-white/68">
                  The answer was not louder branding. It was a more disciplined system, a wider typography scale, and a messaging structure that made the company feel more mature than the category average.
                </div>
              </Reveal>

              <Reveal delay={0.12} className="min-w-0 overflow-hidden rounded-[2rem] border border-white/10 bg-white/6">
                <div className="grid sm:grid-cols-2">
                  {strategy.map((item, i) => (
                    <div
                      key={item.number}
                      className={cn(
                        "border-white/10 p-6 sm:p-7",
                        /* right border except last column */
                        i % 2 === 0 ? "sm:border-r" : "",
                        /* bottom border except last row */
                        i < 2 ? "border-b" : "",
                      )}
                    >
                      <div className="text-[10px] uppercase tracking-[0.3em] text-white/42">{item.number}</div>
                      <div className="mt-3 font-display text-lg leading-[1.15] text-white/92">{item.title}</div>
                      <p className="mt-3 text-sm leading-[1.75] text-white/64">{item.copy}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Identity ──────────────────────────────────────── */}
        <section id="identity" className="bg-[#171412] px-6 py-24 text-[#f7efe7] sm:px-10 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-start gap-10 xl:grid-cols-[0.82fr_1.18fr] xl:gap-16">

              {/* Left: logo system panel — sticky on desktop */}
              <Reveal className="min-w-0 space-y-8 xl:sticky xl:top-10">
                <SectionHeading
                  number="03"
                  label="Visual identity overhaul"
                  title="A flexible brand system designed to look inevitable everywhere it appears."
                  copy="The identity had to travel across business cards, pitch decks, product screens, social banners, and investor slides without losing composure. We built the system around restraint, rhythm, and a tactile sense of premium craft."
                  tone="dark"
                />
                <LogoSystem />
              </Reveal>

              {/* Right: mockup grid */}
              <Reveal delay={0.14} className="min-w-0 flex flex-col gap-5">
                {/* Row 1 */}
                <div className="grid gap-5 sm:grid-cols-[1.3fr_1fr]">
                  <MockupFrame title="Pitch deck cover" caption="Presentation-ready" tone="dark" className="min-h-[20rem]">
                    <PitchDeckMockup />
                  </MockupFrame>
                  <MockupFrame title="Mobile banking UI" caption="Product preview" className="min-h-[20rem]">
                    <MobileMockup />
                  </MockupFrame>
                </div>
                {/* Row 2 */}
                <div className="grid gap-5 sm:grid-cols-[1.3fr_1fr]">
                  <MockupFrame title="Analytics dashboard" caption="Operational view" tone="dark" className="min-h-[20rem]">
                    <DashboardMockup />
                  </MockupFrame>
                  <MockupFrame title="Business cards" caption="Founder stationery" className="min-h-[20rem]">
                    <BusinessCardMockup />
                  </MockupFrame>
                </div>
                {/* Row 3 */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <MockupFrame title="Founder social banner" caption="LinkedIn" tone="dark" className="min-h-[18rem]">
                    <SocialBannerMockup />
                  </MockupFrame>
                  <MockupFrame title="Announcement graphic" caption="Launch language" className="min-h-[18rem]">
                    <AnnouncementGraphic />
                  </MockupFrame>
                </div>
              </Reveal>

            </div>
          </div>
        </section>

        {/* ── Website ───────────────────────────────────────── */}
        <section id="website" className="bg-[#f4eee5] px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
              <Reveal className="min-w-0 space-y-8">
                <SectionHeading
                  number="04"
                  label="Digital presence redesign"
                  title="The homepage was rebuilt to establish trust within the first five seconds."
                  copy="The interface system was simplified to reduce cognitive overload while reinforcing enterprise credibility. Typography was widened, content was reordered, and every section was given a single job inside a cleaner conversion flow."
                />
                <div className="space-y-4 border-l border-black/10 pl-6 text-[1rem] leading-8 text-[#584f47]">
                  <p>The site was designed like a documentary sequence, with proof arriving before pressure and emotion supporting evidence rather than competing with it.</p>
                  <p>Motion was used sparingly: slow reveal transitions, soft parallax, and hover states that feel alive without introducing noise.</p>
                </div>
              </Reveal>

              <Reveal delay={0.14} className="min-w-0">
                <WebsitePreview />
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Architecture ──────────────────────────────────── */}
        <section id="architecture" className="bg-[linear-gradient(180deg,#dfe6ea_0%,#cfd7db_100%)] px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
              <Reveal className="min-w-0 space-y-8">
                <SectionHeading
                  number="05"
                  label="Content architecture"
                  title="Messaging was reorganized around decisions, not features."
                  copy="We simplified fintech jargon, clarified navigation, and separated investor proof from customer proof. The new structure guided users from curiosity to confidence and then into action without feeling forced."
                />
                <div className="rounded-[1.5rem] border border-black/10 bg-white/56 p-5 text-sm leading-7 text-black/58">
                  The company now tells one story across the homepage, pitch materials, product screens, and enterprise content. That consistency made the brand feel larger than any single asset.
                </div>
              </Reveal>

              <Reveal delay={0.14} className="min-w-0">
                <ContentArchitecture />
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Outcome ───────────────────────────────────────── */}
        <section
          ref={outcomeRef}
          id="outcome"
          className="relative isolate bg-[#141210] px-6 pb-16 pt-24 text-[#f7efe6] sm:px-10 sm:pb-20 lg:px-12 lg:pb-24 lg:pt-32"
          style={{ clipPath: "inset(0)" }}
        >
          <motion.img
            src="/images/hero-fintech.jpg"
            alt="Final transformation atmosphere"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
            style={{ y: outcomeY, scale: outcomeScale }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,18,16,0.93)_0%,rgba(20,18,16,0.78)_55%,rgba(20,18,16,0.96)_100%)]" />

          <div className="relative mx-auto max-w-7xl">
            <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">

              <Reveal className="min-w-0 space-y-8">
                <SectionHeading
                  number="06"
                  label="Final transformation"
                  title="The brand now carries the business instead of catching up to it."
                  copy="Morrow's new identity, website, and messaging system now read like the company it has already become: premium, composed, and ready for enterprise scrutiny."
                  tone="dark"
                />
                <div className="max-w-prose border-l border-white/10 pl-6 text-[1rem] leading-8 text-white/68">
                  The result felt less like a refresh and more like a signal correction. The product became easier to trust, the founder story became easier to believe, and the entire presence felt more investable.
                </div>
              </Reveal>

              <Reveal delay={0.14} className="min-w-0 space-y-5">
                {/* Outcome stats */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {outcomes.map((item) => (
                    <div key={item.label} className="min-w-0 rounded-[1.5rem] border border-white/10 bg-white/6 p-5 backdrop-blur-sm">
                      <div className="font-display text-[clamp(1.6rem,2.2vw,2.4rem)] tracking-[-0.04em]">{item.value}</div>
                      <div className="mt-2 text-[10px] uppercase tracking-[0.26em] text-white/46 leading-[1.4]">{item.label}</div>
                    </div>
                  ))}
                </div>

                {/* Reflection block */}
                <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-sm sm:grid-cols-[1fr_1fr] sm:p-7">
                  <div className="min-w-0 space-y-4">
                    <div className="text-[10px] uppercase tracking-[0.34em] text-white/42">Founder reflection</div>
                    <div className="font-display text-[clamp(1.3rem,1.8vw,1.7rem)] leading-[1.15] text-white/92">
                      We did not make the company louder. We made it unmistakable.
                    </div>
                    <p className="text-sm leading-7 text-white/66">
                      That shift changed how the team sold, how investors evaluated the opportunity, and how the market understood the next chapter.
                    </p>
                  </div>
                  <div className="rounded-[1.5rem] bg-[linear-gradient(150deg,rgba(215,138,116,0.16),rgba(112,125,167,0.12),rgba(148,167,155,0.08))] p-5">
                    <div className="text-[10px] uppercase tracking-[0.32em] text-white/42">Closing note</div>
                    <div className="mt-4 space-y-3 text-sm leading-7 text-white/70">
                      <p>Investor meetings felt more aligned.</p>
                      <p>Enterprise trust became easier to earn.</p>
                      <p>Demo requests felt less frictional.</p>
                      <p>The brand finally matched the ambition of the company.</p>
                    </div>
                  </div>
                </div>

                {/* Cinematic footer colophon */}
                <footer className="mt-2 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/6">
                      <svg viewBox="0 0 32 32" className="h-3.5 w-3.5 text-white/70" fill="none" aria-hidden="true">
                        <path d="M8 24V8l8 8 8-8v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.32em] text-white/40">
                      Morrow — Series A fintech transformation
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-[0.32em] text-white/32">
                    <span>Brand strategy</span>
                    <span className="h-px w-4 shrink-0 bg-white/16" />
                    <span>Visual identity</span>
                    <span className="h-px w-4 shrink-0 bg-white/16" />
                    <span>Digital presence</span>
                  </div>
                </footer>
              </Reveal>

            </div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}

export default App;
