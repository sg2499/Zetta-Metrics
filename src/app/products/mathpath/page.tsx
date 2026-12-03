import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Gift, Lock, Medal, Sparkles } from "lucide-react";
import { mathpathWorkspaces, products } from "@/lib/content";
import ProductShowcase from "@/components/sections/ProductShowcase";
import ProductFacts from "@/components/sections/ProductFacts";
import RankLadder from "@/components/sections/RankLadder";
import PaymentsFlow from "@/components/sections/PaymentsFlow";
import SectionHeader from "@/components/sections/SectionHeader";
import SectionGlow from "@/components/sections/SectionGlow";
import HeroBackground from "@/components/sections/HeroBackground";
import IconBadge from "@/components/sections/IconBadge";
import Reveal from "@/components/motion/Reveal";
import MagneticLink from "@/components/motion/MagneticLink";

const product = products.find((p) => p.slug === "mathpath")!;
const competitionPath = ("competitionPath" in product && product.competitionPath) || [];

export const metadata: Metadata = {
  title: product.name,
  description: product.summary,
};

export default function MathPathPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-24">
        <HeroBackground />
        <div className="container-custom relative z-10">
          <div className="text-center">
            <Reveal immediate>
              <span
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
                style={{ borderColor: "var(--glass-border)", background: "var(--glass-bg)", color: "var(--status-live)" }}
              >
                <span className="status-dot pulse-dot" style={{ backgroundColor: "var(--status-live)" }} />
                {product.statusLabel} · {product.eyebrow}
              </span>
              <h1 className="mt-7 font-display text-[3.4rem] font-extrabold leading-[0.95] tracking-[-0.05em] sm:text-7xl lg:text-8xl" style={{ color: "var(--text-primary)" }}>
                MathPath <span className="gradient-text">Platform</span>
              </h1>
              <p className="mt-6 text-balance font-display text-xl font-bold leading-snug tracking-tight sm:text-2xl" style={{ color: "var(--text-primary)" }}>
                {product.tagline}
              </p>
              <p className="mt-5 text-base leading-7 sm:text-lg sm:leading-8" style={{ color: "var(--text-secondary)" }}>
                {product.summary}
              </p>
            </Reveal>
            <Reveal immediate delay={0.1}>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <MagneticLink href="#tour" className="btn-primary px-7 py-4 text-sm">
                  Tour the platform <ArrowRight size={16} />
                </MagneticLink>
                <MagneticLink href="/services" className="btn-secondary px-7 py-4 text-sm">
                  Build something like this
                </MagneticLink>
              </div>
              <p className="mt-5 text-xs leading-5" style={{ color: "var(--text-muted)" }}>
                <Lock size={12} className="mr-1.5 inline-block -translate-y-px" /> Private to MathPath. Live with its students, teachers and centres.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2} y={40}>
            <div id="tour" className="mt-16 scroll-mt-28">
              <ProductShowcase />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Product facts */}
      <section className="relative pb-8">
        <div className="container-custom">
          <ProductFacts slug="mathpath" />
        </div>
      </section>

      {/* The competition path: mock exams → practice papers → the Annual Competition */}
      <section className="band relative overflow-hidden py-24">
        <SectionGlow
          blobs={[
            { size: 460, top: "0%", left: "-8%", color: "primary" },
            { size: 400, bottom: "0%", right: "-8%", color: "secondary", delay: 4 },
          ]}
        />
        <div className="container-custom">
          <SectionHeader
            eyebrow="The competition path"
            title={
              <>
                From the first mock <span className="gradient-text">to the main event.</span>
              </>
            }
            description="The Annual Competition is the high point of a MathPath student's year. The platform prepares every student for it, step by step, then runs the event itself."
          />
          <ol className="relative mt-14 grid items-stretch gap-5 md:grid-cols-3">
            {/* connecting rule behind the step markers (desktop) */}
            <div
              className="pointer-events-none absolute left-[16%] right-[16%] top-[2.1rem] hidden h-px md:block"
              style={{ background: "linear-gradient(90deg, transparent, var(--accent), var(--glow-secondary), var(--accent), transparent)" }}
              aria-hidden="true"
            />
            {competitionPath.map((step, i) => {
              const finale = i === competitionPath.length - 1;
              return (
                <Reveal key={step.title} delay={i * 0.08} className="h-full">
                  <li
                    className="surface-card hover-card relative flex h-full flex-col p-7"
                    style={finale ? { borderColor: "var(--accent)", boxShadow: "var(--shadow-glow)" } : undefined}
                  >
                    <div className="flex items-center gap-3">
                      <IconBadge icon={step.icon} />
                      <span className="font-display text-xs font-extrabold uppercase tracking-[0.18em]" style={{ color: "var(--accent)" }}>
                        {finale ? "The main event" : `Step ${String(i + 1).padStart(2, "0")}`}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6" style={{ color: "var(--text-secondary)" }}>
                      {step.detail}
                    </p>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Workspaces */}
      <section id="workspaces" className="relative scroll-mt-24 overflow-hidden py-24">
        <SectionGlow
          blobs={[
            { size: 480, top: "10%", right: "-12%", color: "primary" },
            { size: 400, bottom: "10%", left: "-12%", color: "secondary", delay: 5 },
          ]}
        />
        <div className="container-custom">
          <SectionHeader
            eyebrow="Three workspaces"
            title={
              <>
                One platform. <span className="gradient-text">Built for every role.</span>
              </>
            }
            description="Admins, teachers and students each get a workspace built around their job, and see only what that job needs."
          />
          <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
            {mathpathWorkspaces.map((w, i) => {
              const Icon = w.icon;
              return (
                <Reveal key={w.id} delay={i * 0.07} className="h-full">
                  <div className="surface-card hover-card flex h-full flex-col p-7 sm:p-8">
                    <span
                      className="inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.14em]"
                      style={{ background: "var(--accent-soft)", color: "var(--accent)" }}
                    >
                      <Icon size={14} /> {w.label}
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight tracking-[-0.03em]" style={{ color: "var(--text-primary)" }}>
                      {w.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7" style={{ color: "var(--text-secondary)" }}>
                      {w.summary}
                    </p>
                    <ul className="mt-6 space-y-3 border-t pt-6" style={{ borderColor: "var(--border-subtle)" }}>
                      {w.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-3 text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                          <CheckCircle2 size={17} className="mt-0.5 shrink-0" style={{ color: "var(--accent)" }} />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-auto pt-6 text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
                      {w.screens.length} screens in the tour above: {w.screens.map((sc) => sc.caption).join(", ")}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ranks and rewards */}
      <section className="band relative overflow-hidden py-24">
        <SectionGlow
          blobs={[
            { size: 480, top: "0%", right: "-10%", color: "secondary" },
            { size: 400, bottom: "0%", left: "-8%", color: "primary", delay: 4 },
          ]}
        />
        <div className="container-custom">
          <SectionHeader
            eyebrow="Ranks and rewards"
            title={
              <>
                Practice that students <span className="gradient-text">want to come back to.</span>
              </>
            }
            description="Every sheet, mock and assessment earns XP and MathCoins. XP climbs a 34-division ladder from Copper to Champion. Coins buy real rewards."
          />
          <Reveal delay={0.1} y={30}>
            <div className="mt-14">
              <RankLadder />
            </div>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              { icon: Medal, title: "A rank-up is an event", detail: "Every new division opens with a cinematic cut scene and its own forged 3D medallion, so progress feels earned." },
              { icon: Gift, title: "A store for MathCoins", detail: "Students spend what they earn on real rewards, set the next one as their goal, and collect it at their centre." },
              { icon: Sparkles, title: "Small moments that count", detail: "Podium leaderboards, practice heatmaps, badges in a trophy room, and a birthday greeting waiting on the dashboard." },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.07} className="h-full">
                <div className="surface-card hover-card flex h-full flex-col p-7">
                  <IconBadge icon={c.icon} />
                  <h3 className="mt-5 font-display text-lg font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>{c.title}</h3>
                  <p className="mt-2 text-sm leading-6" style={{ color: "var(--text-secondary)" }}>{c.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Fees and payments */}
      <section className="relative overflow-hidden py-24">
        <SectionGlow blobs={[{ size: 460, top: "10%", left: "-10%", color: "primary" }]} />
        <div className="container-custom">
          <SectionHeader
            eyebrow="Fees and payments"
            title={
              <>
                The business side runs <span className="gradient-text">on the same platform.</span>
              </>
            }
            description="New admissions, monthly billing, UPI, bank and counter payments, follow-ups and WhatsApp receipts to parents, run from the same platform as the classroom."
          />
          <div className="mt-14">
            <PaymentsFlow />
          </div>
        </div>
      </section>

      {/* Platform highlights */}
      <section className="relative overflow-hidden py-24">
        <SectionGlow blobs={[{ size: 460, top: "0%", left: "30%", color: "tertiary" }]} />
        <div className="container-custom">
          <SectionHeader
            eyebrow="Under the hood"
            title="What the platform does."
            description="From the classroom to the fee desk to the parent's phone: the mechanics that make it trustworthy enough to run MathPath every day, and its Annual Competition once a year."
          />
          <div className="mt-14 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {product.highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 0.05} className="h-full">
                <div className="surface-card hover-card flex h-full flex-col p-7">
                  <IconBadge icon={h.icon} />
                  <h3 className="mt-5 font-display text-lg font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
                    {h.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6" style={{ color: "var(--text-secondary)" }}>
                    {h.detail}
                  </p>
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
                <h2 className="section-title">Want a platform like this for your institution?</h2>
                <p className="mt-4 text-base leading-7" style={{ color: "var(--text-secondary)" }}>
                  The MathPath Platform is private to MathPath&apos;s students, but the way we built it isn&apos;t. Share your requirements, get an estimate, and we build it from scratch once you approve.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <MagneticLink href="/services" className="btn-primary whitespace-nowrap px-7 py-4 text-sm">
                  How we build <ArrowRight size={16} />
                </MagneticLink>
                <MagneticLink href="/products/krama" className="btn-secondary whitespace-nowrap px-7 py-4 text-sm">
                  See Krama
                </MagneticLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
