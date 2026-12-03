import { BadgeCheck, Building2, Download, ExternalLink, FileCheck2 } from "lucide-react";
import { brand, registrations } from "@/lib/content";
import Reveal from "@/components/motion/Reveal";

const label = "text-[0.68rem] font-bold uppercase tracking-[0.16em]";

type Row = { term: string; value: string; mono?: boolean };

const cards: {
  icon: typeof Building2;
  eyebrow: string;
  title: string;
  rows: Row[];
  link: { href: string; label: string; download?: boolean };
  secondary?: { href: string; label: string };
}[] = [
  {
    icon: Building2,
    eyebrow: "Ministry of Corporate Affairs",
    title: "Incorporated company",
    rows: [
      { term: "CIN", value: brand.cin, mono: true },
      { term: "Incorporated", value: brand.incorporated },
      { term: "Status", value: "Private Limited Company" },
    ],
    link: { href: registrations.mca.verifyUrl, label: "Verify on MCA" },
  },
  {
    icon: BadgeCheck,
    eyebrow: "DPIIT · Startup India",
    title: "Recognised startup",
    rows: [
      { term: "Certificate no.", value: registrations.dpiit.number, mono: true },
      { term: "Sector", value: registrations.dpiit.sector },
      { term: "Valid until", value: registrations.dpiit.validUntil },
    ],
    link: { href: registrations.dpiit.certificate, label: "Download certificate (PDF)", download: true },
    secondary: { href: registrations.dpiit.verifyUrl, label: "Startup India" },
  },
  {
    icon: FileCheck2,
    eyebrow: "Ministry of MSME",
    title: "Udyam registered",
    rows: [
      { term: "Udyam no.", value: registrations.udyam.number, mono: true },
      { term: "Enterprise type", value: registrations.udyam.type },
      { term: "Activity", value: registrations.udyam.activity },
    ],
    link: { href: registrations.udyam.verifyUrl, label: "Verify on Udyam portal" },
  },
];

/**
 * Registrations and recognition: each credential shows its public identifier
 * and a way to check it at the issuing authority. PAN, TAN and the raw
 * certificates are deliberately not published; clients can ask for them.
 */
export default function Registrations() {
  return (
    <div>
      <div className="grid items-stretch gap-5 md:grid-cols-3">
        {cards.map((c, i) => {
          const Icon = c.icon;
          return (
            <Reveal key={c.title} delay={i * 0.07} className="h-full">
              <div className="surface-card hover-card flex h-full flex-col p-7">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: "linear-gradient(150deg, var(--accent-soft), transparent)", border: "1px solid var(--glass-border)", color: "var(--accent)" }}
                  >
                    <Icon size={19} />
                  </span>
                  <p className={label} style={{ color: "var(--text-muted)" }}>
                    {c.eyebrow}
                  </p>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
                  {c.title}
                </h3>
                <dl className="mt-5 divide-y" style={{ borderColor: "var(--border-subtle)" }}>
                  {c.rows.map((r) => (
                    <div key={r.term} className="flex items-baseline justify-between gap-4 py-2.5" style={{ borderColor: "var(--border-subtle)" }}>
                      <dt className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
                        {r.term}
                      </dt>
                      <dd
                        className={`min-w-0 text-right text-sm font-semibold [overflow-wrap:anywhere] ${r.mono ? "font-mono text-[0.78rem]" : ""}`}
                        style={{ color: "var(--text-primary)" }}
                      >
                        {r.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
                  <a
                    href={c.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    {...(c.link.download ? { download: true } : {})}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-80"
                    style={{ color: "var(--accent)" }}
                  >
                    {c.link.download ? <Download size={14} /> : <ExternalLink size={14} />} {c.link.label}
                  </a>
                  {c.secondary && (
                    <a
                      href={c.secondary.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-80"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <ExternalLink size={14} /> {c.secondary.label}
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
      <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-6" style={{ color: "var(--text-muted)" }}>
        PAN, TAN and the full registration certificates are available to clients and partners on request at {brand.email}.
      </p>
    </div>
  );
}
