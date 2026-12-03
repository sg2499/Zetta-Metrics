import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  ClipboardCheck,
  FileSearch,
  GraduationCap,
  Layers,
  LifeBuoy,
  MessageCircle,
  PencilRuler,
  Rocket,
  ScrollText,
  ShieldCheck,
  Users,
  Workflow,
  Calculator,
  FlaskConical,
} from "lucide-react";
import { brand } from "@/lib/content";
import SectionHeader from "@/components/sections/SectionHeader";
import SectionGlow from "@/components/sections/SectionGlow";
import HeroBackground from "@/components/sections/HeroBackground";
import IconBadge from "@/components/sections/IconBadge";
import Reveal from "@/components/motion/Reveal";
import MagneticLink from "@/components/motion/MagneticLink";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Zetta Metrics builds education software from scratch: we take your requirements, give you an estimate, and build only after you approve it, through to launch and support.",
};

const stages = [
  {
    icon: FileSearch,
    title: "Requirements",
    detail: "We sit with the people who run the work and write down every role, hand-off and rule, in plain language you can read and correct.",
    gets: "A written requirements document",
  },
  {
    icon: Calculator,
    title: "Estimate",
    detail: "We scope what it takes to build and give you an estimate for the work, before anything is built.",
    gets: "A written estimate and plan",
  },
  {
    icon: BadgeCheck,
    title: "Your approval",
    detail: "Nothing gets built until you have read the plan and said yes. Tell us what to change before we start.",
    gets: "A scope you have signed off",
  },
  {
    icon: PencilRuler,
    title: "Design and build",
    detail: "We design every role's workspace and build the whole platform from scratch, with security in the first release and progress you can see along the way.",
    gets: "Working software, in stages",
  },
  {
    icon: FlaskConical,
    title: "Testing with your team",
    detail: "Your people use it on real scenarios. We fix what they find before real students, parents or staff depend on it.",
    gets: "A platform your team has tried",
  },
  {
    icon: Rocket,
    title: "Launch and support",
    detail: "We take it live, hand it over, and stay on to support it and to extend it as your program grows.",
    gets: "A live platform and a team behind it",
  },
];

const builds = [
  { icon: GraduationCap, title: "Learning platforms", detail: "Practice, lessons and progress for students, with a workspace for each teacher and admin." },
  { icon: ClipboardCheck, title: "Assessments and exams", detail: "Timed, server-scored tests and mock exams, including scheduled papers and fair ranking." },
  { icon: Banknote, title: "Fees and administration", detail: "Admissions, invoicing, receipts and payments, follow-ups and expenses for your centres." },
  { icon: MessageCircle, title: "Parent communication", detail: "Receipts, reports and updates that reach parents on WhatsApp, with a log of what was sent." },
  { icon: Layers, title: "Content pipelines", detail: "Your curriculum, imported from spreadsheets, checked automatically and published only when reviewed." },
  { icon: ScrollText, title: "Reports and records", detail: "Live reports, report cards and an audit trail, so every decision can be explained." },
];

const commitments = [
  { icon: Users, title: "Every role gets its own workspace", detail: "Admins, teachers, students and parents each see exactly what their job needs." },
  { icon: ShieldCheck, title: "Rules decided on the server", detail: "Scores, timers and approvals can't be edited from a browser, and access is by role." },
  { icon: Workflow, title: "Built from scratch, for you", detail: "Your process, your terms and your branding. Not a template with the name changed." },
  { icon: LifeBuoy, title: "We stay after launch", detail: "Support and new features continue once you are live, from the same team that built it." },
];

export default function ServicesPage() {
  return (
    <div>
      <section className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-24">
        <HeroBackground />
        <div className="container-custom relative z-10">
          <Reveal immediate>
            <div className="mx-auto max-w-4xl text-center">
              <p className="eyebrow mb-5">Services</p>
              <h1 className="text-balance font-display text-[2.9rem] font-extrabold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-[4.6rem]" style={{ color: "var(--text-primary)" }}>
                Education software, built <span className="gradient-text">from scratch to launch.</span>
              </h1>
              <p className="mx-auto mt-7 max-w-2xl text-base leading-8 sm:text-lg" style={{ color: "var(--text-secondary)" }}>
                You tell us how your institution runs. We write it down, give you an estimate, and start building only after you approve it. Then we take it all the way to a live platform your team can depend on.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <MagneticLink href="/contact" className="btn-primary px-7 py-4 text-sm">
                  Start with your requirements <ArrowRight size={16} />
                </MagneticLink>
                <MagneticLink href="/products/mathpath" className="btn-secondary px-7 py-4 text-sm">
                  See what we built
                </MagneticLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="relative overflow-hidden py-24">
        <SectionGlow blobs={[{ size: 480, top: "0%", left: "-10%", color: "primary" }]} />
        <div className="container-custom">
          <SectionHeader
            eyebrow="How a project runs"
            title={<>Six stages, and <span className="gradient-text">you decide at each one.</span></>}
            description="You see the plan and the estimate first, and building starts when you say so."
          />
          <ol className="mt-14 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {stages.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06} className="h-full">
                <li className="surface-card hover-card flex h-full list-none flex-col p-7">
                  <div className="flex items-center justify-between">
                    <IconBadge icon={s.icon} />
                    <span className="font-display text-4xl font-extrabold tracking-[-0.05em]" style={{ color: "var(--border-strong)" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>{s.title}</h3>
                  <p className="mt-2 text-sm leading-6" style={{ color: "var(--text-secondary)" }}>{s.detail}</p>
                  <p className="mt-auto pt-5 text-xs font-semibold uppercase tracking-[0.12em]" style={{ color: "var(--accent)" }}>
                    You get: <span className="normal-case tracking-normal" style={{ color: "var(--text-primary)" }}>{s.gets}</span>
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* What we build */}
      <section className="relative overflow-hidden py-24">
        <SectionGlow blobs={[{ size: 460, top: "10%", right: "-10%", color: "tertiary" }]} />
        <div className="container-custom">
          <SectionHeader
            eyebrow="What we build"
            title={<>Everything an institution <span className="gradient-text">runs on.</span></>}
            description="The pieces below are already running in the MathPath Platform. Your system uses the ones you need, built around your process."
          />
          <div className="mt-14 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {builds.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.05} className="h-full">
                <div className="surface-card hover-card flex h-full flex-col p-7">
                  <IconBadge icon={b.icon} />
                  <h3 className="mt-5 font-display text-lg font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>{b.title}</h3>
                  <p className="mt-2 text-sm leading-6" style={{ color: "var(--text-secondary)" }}>{b.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="relative overflow-hidden py-24">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Proof"
            title={<>We build what we <span className="gradient-text">put in front of you.</span></>}
            description="The MathPath Platform was built this way, from the first requirement to a live program with real students, teachers and centres. Krama is being built the same way for CBSE and ICSE schools."
          />
          <div className="mt-14 grid items-stretch gap-5 md:grid-cols-2">
            {[
              { name: "MathPath Platform", status: "Live", href: "/products/mathpath", detail: "An abacus program run end to end: practice, assessments, the Annual Competition, ranks and rewards, fees and WhatsApp updates to parents." },
              { name: "Krama", status: "In development", href: "/products/krama", detail: "A learning platform for CBSE and ICSE schools, Classes 5 to 10, with its core already running on all 15 Class 5 Maths chapters." },
            ].map((p, i) => (
              <Reveal key={p.name} delay={i * 0.07} className="h-full">
                <Link href={p.href} className="group surface-card hover-card flex h-full flex-col p-8">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>{p.status}</span>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>{p.name}</h3>
                  <p className="mt-3 text-sm leading-7" style={{ color: "var(--text-secondary)" }}>{p.detail}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold" style={{ color: "var(--accent)" }}>
                    Explore <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Commitments */}
      <section className="relative overflow-hidden py-24">
        <SectionGlow blobs={[{ size: 440, bottom: "0%", left: "-8%", color: "secondary" }]} />
        <div className="container-custom">
          <SectionHeader eyebrow="Our standard" title={<>What every build <span className="gradient-text">includes.</span></>} />
          <div className="mt-14 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06} className="h-full">
                <div className="surface-card hover-card flex h-full flex-col p-7">
                  <IconBadge icon={c.icon} />
                  <h3 className="mt-5 font-display text-base font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>{c.title}</h3>
                  <p className="mt-2 text-sm leading-6" style={{ color: "var(--text-secondary)" }}>{c.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-24">
        <div className="container-custom">
          <Reveal>
            <div className="cta-panel relative flex flex-col items-start gap-8 overflow-hidden p-10 sm:p-14 md:flex-row md:items-center md:justify-between">
              <SectionGlow blobs={[{ size: 420, top: "-40%", right: "-5%", color: "primary" }]} />
              <div className="min-w-0 flex-1">
                <h2 className="section-title">Have a program that deserves real software?</h2>
                <p className="mt-4 text-base leading-7" style={{ color: "var(--text-secondary)" }}>
                  Tell us how it runs today. We will reply personally, and if it fits, the next step is a requirements session. You can also write to {brand.email}.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <MagneticLink href="/contact" className="btn-primary whitespace-nowrap px-7 py-4 text-sm">
                  Talk to us <ArrowRight size={16} />
                </MagneticLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
