import { useState, type ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  Check,
  Database,
  FileCheck2,
  GraduationCap,
  Headphones,
  Layers3,
  Linkedin,
  LockKeyhole,
  Mail,
  Menu,
  Send,
  Server,
  Settings2,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";

import { DeploymentComparison } from "@/components/DeploymentComparison";
import { DeploymentDiagram } from "@/components/DeploymentDiagram";
import { HerculesBrand } from "@/components/HerculesBrand";
import { ProductVisual } from "@/components/ProductVisual";
import { Button } from "@/components/ui/button";
import {
  contactHref,
  demoRequestHref,
  navigation,
  siteConfig,
} from "@/lib/site-config";

function CtaButton({
  outline = false,
  children = "Request a Demo",
  href = demoRequestHref(),
}: {
  outline?: boolean;
  children?: ReactNode;
  href?: string;
}) {
  return (
    <Button
      asChild
      variant={outline ? "outline" : "default"}
      className="group h-11 rounded-sm px-5 text-[13px]"
    >
      <a href={href}>
        {children}
        <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </Button>
  );
}

function Eyebrow({ number, children }: { number: string; children: ReactNode }) {
  return (
    <p className="mb-6 flex items-center gap-3 text-[11px] font-mono uppercase text-muted-foreground">
      <span className="text-primary">{number}</span>
      <span className="h-px w-6 bg-border" />
      {children}
    </p>
  );
}

const workflow = [
  {
    icon: Server,
    title: "Deploy in your environment",
    detail:
      "Stand up the Hercules application in infrastructure your organisation controls, with implementation assistance from our team.",
  },
  {
    icon: Settings2,
    title: "Configure campaigns",
    detail:
      "Choose templates, sender settings, red flags, target groups and schedules. Manage employee participation through organisation-managed workflows.",
  },
  {
    icon: Send,
    title: "Run simulations",
    detail:
      "Deliver realistic email phishing and SMS smishing scenarios that reflect the pressure and context employees actually encounter.",
  },
  {
    icon: BarChart3,
    title: "Measure responses",
    detail:
      "Track clicks, submissions and report-phish events, and build individual and department-level risk profiles over time.",
  },
  {
    icon: GraduationCap,
    title: "Review and improve",
    detail:
      "Use analytics, trend reporting and compliance evidence to target awareness education where it is needed.",
  },
];

const capabilities = [
  {
    icon: Mail,
    title: "Phishing simulation management",
    description:
      "Build email phishing and SMS smishing campaigns with templates, sender configuration, red flags, target groups and scheduling.",
    points: [
      "African-context BEC and social-engineering scenarios",
      "Template builder with custom campaign content",
      "Targeting, sender domains and delivery scheduling",
    ],
  },
  {
    icon: BarChart3,
    title: "Campaign analytics",
    description:
      "See campaign status, delivery, click and submission rates, and report-phish activity in one operational view.",
    points: [
      "Campaign status and completion breakdown",
      "Click, submission and report-phish metrics",
      "Recent campaign results and trend views",
    ],
  },
  {
    icon: UserCheck,
    title: "Employee risk assessment",
    description:
      "Track individual and department-level human risk scores over time and identify where risk is concentrated.",
    points: [
      "Human risk scoring and trend analysis",
      "Department and organisation comparisons",
      "Targeted follow-up based on observed behaviour",
    ],
  },
  {
    icon: GraduationCap,
    title: "Security awareness training",
    description:
      "Deliver targeted micro-training at the moment an employee interacts with a simulated threat, when the lesson is most relevant.",
    points: [
      "In-context coaching after a simulation interaction",
      "Short learning topics and knowledge checks",
      "Training completion and awareness tracking",
    ],
  },
  {
    icon: FileCheck2,
    title: "Compliance and reporting",
    description:
      "Generate audit-ready evidence covering simulation results, training completion and risk reduction over time.",
    points: [
      "Board-ready human risk reporting",
      "Audit evidence and export packages",
      "Framework-aligned compliance reporting",
    ],
  },
  {
    icon: LockKeyhole,
    title: "Access and audit controls",
    description:
      "Support accountable operation with role-based access and audit records that remain within your environment.",
    points: [
      "Role-based access for platform operators",
      "Audit records for campaign and platform activity",
      "Organisation-scoped data separation",
    ],
  },
];

const reasons = [
  {
    title: "Employee data stays under organisational control.",
    detail:
      "Employee records and simulation data are intended to remain in the environment your organisation operates.",
  },
  {
    title: "Deployment within customer-controlled infrastructure.",
    detail:
      "Run the application in infrastructure you already control or choose to provision.",
  },
  {
    title: "Greater control over campaign operations.",
    detail:
      "Decide when simulations run, which employees participate and how results are managed.",
  },
  {
    title: "Purpose-built phishing simulation capabilities.",
    detail:
      "Use a platform designed specifically for campaign design, measurement, training and reporting.",
  },
  {
    title: "Technical expertise and implementation support.",
    detail:
      "Work with a team that understands phishing simulation and security awareness programmes, not just software.",
  },
  {
    title: "Analytics and reporting for security improvement.",
    detail:
      "Turn campaign outcomes into practical insight for awareness planning and compliance reporting.",
  },
];

const audiences = [
  "Security and awareness teams",
  "Risk and compliance functions",
  "Regulated organisations",
  "Organisations with data residency requirements",
];

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a className="skip-link" href="#overview">
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="site-container flex h-[72px] items-center justify-between gap-4">
          <a href="#overview" aria-label="Hercules Suite home">
            <HerculesBrand />
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
            {navigation.map((item) => (
              <Button
                key={item.id}
                variant="link"
                asChild
                className="h-auto p-0 text-[12px] font-normal text-muted-foreground hover:text-foreground hover:no-underline"
              >
                <a href={`#${item.id}`}>{item.label}</a>
              </Button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <CtaButton outline />
            </div>
            <Button
              className="lg:hidden"
              variant="ghost"
              size="icon"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="site-container flex flex-col gap-1 border-t border-border py-4 lg:hidden"
          >
            {navigation.map((item) => (
              <Button
                key={item.id}
                asChild
                variant="ghost"
                className="justify-start"
                onClick={() => setMenuOpen(false)}
              >
                <a href={`#${item.id}`}>{item.label}</a>
              </Button>
            ))}

            <div className="mt-3" onClick={() => setMenuOpen(false)}>
              <CtaButton />
            </div>
          </nav>
        )}
      </header>

      <main>
        <section id="overview" className="hero-section relative overflow-hidden pt-[72px]">
          <div className="hero-scene absolute inset-0" aria-hidden="true">
            <div className="scene-grid absolute inset-0" />
            <div className="hero-geometry absolute animate-soft-float">
              <div className="hero-visual-frame h-full">
                <div className="flex items-center justify-between border-b border-border px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
                  <span>Hercules Suite / Product</span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-destructive/70" />
                    <span className="h-1.5 w-1.5 rounded-full bg-warning/70" />
                    <span className="h-1.5 w-1.5 rounded-full bg-success/70" />
                  </span>
                </div>
                <div className="relative h-[calc(100%-37px)] overflow-hidden">
                  <img
                    src={siteConfig.assets.heroVisual}
                    alt="Hercules Suite analytics dashboard"
                    className="h-full w-full object-cover object-left-top"
                  />
                  <div className="scan-line animate-scan-line" />
                </div>
              </div>
            </div>
          </div>

          <div className="site-container relative py-16 md:py-24">
            <div className="relative max-w-[650px]">
              <p className="mb-7 flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
                <span className="h-1.5 w-1.5 bg-primary" />
                CUSTOMER-DEPLOYED. PURPOSE-BUILT.
              </p>
              <p className="mb-5 text-[15px] font-semibold uppercase">
                Hercules <span className="text-primary">Suite</span>
              </p>
              <h1 className="hero-title">
                Phishing Simulations.{" "}
                <br />
                <span className="text-muted-foreground">
                  On Your Infrastructure.
                  <br className="hidden sm:block" /> Under Your Control.
                </span>
              </h1>
              <p className="mt-7 max-w-[520px] text-[15px] leading-[1.8] text-muted-foreground">
                Hercules Suite gives organisations the platform and expertise to run
                realistic phishing simulations and security awareness programmes within
                their own environments. Keep control of your employee data, campaign
                workflows and reporting while using purpose-built tools to measure and
                improve your organisation&apos;s security posture.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <CtaButton />
                <Button
                  asChild
                  variant="ghost"
                  className="group h-11 px-2 text-[13px]"
                >
                  <a href="#platform">
                    Explore the Platform
                    <ArrowRight className="transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
              </div>
              <p className="mt-6 text-[11px] text-muted-foreground">
                Built for security and awareness teams.
                <span className="mx-2 text-border">/</span>
                Customer-deployed. Organisation-managed.
              </p>
            </div>
          </div>

          <div className="site-container relative flex justify-end pb-5">
            <span className="font-mono text-[10px] text-muted-foreground">
              HERCULES SUITE / PHISHING SIMULATION &amp; SECURITY AWARENESS
            </span>
          </div>
        </section>

        <section className="border-y border-border">
          <div className="site-container flex flex-wrap items-center justify-between gap-5 py-6 text-[12px] text-muted-foreground">
            <span className="font-medium text-foreground">
              Built for organisations that need control of their awareness programme
            </span>
            <span className="flex items-center gap-2">
              <Database className="h-4 w-4 text-primary" />
              Employee data under your control
            </span>
            <span className="flex items-center gap-2">
              <Server className="h-4 w-4 text-info" />
              Customer-deployed application
            </span>
            <span className="flex items-center gap-2">
              <FileCheck2 className="h-4 w-4 text-success" />
              Compliance reporting
            </span>
            <span className="flex items-center gap-2">
              <Headphones className="h-4 w-4 text-primary" />
              Implementation &amp; support
            </span>
          </div>
        </section>

        <section id="platform" className="section-space border-b border-border">
          <div className="site-container">
            <Eyebrow number="01">Product overview</Eyebrow>
            <div className="grid items-start gap-10 md:grid-cols-2 md:gap-20">
              <h2 className="section-title max-w-[520px]">
                A phishing simulation platform built for the full programme.
              </h2>
              <div className="space-y-5 text-[14px] leading-[1.85] text-muted-foreground">
                <p>
                  Hercules Suite gives security teams purpose-built tools to design
                  campaigns, assess susceptibility, deliver in-context education and
                  produce reporting, without handing employee data to a centrally hosted
                  simulation service.
                </p>
                <p>
                  The platform supports the operational workflow from deployment and
                  campaign configuration through to analytics, awareness improvement and
                  compliance evidence.
                </p>
                <p className="border-l-2 border-primary pl-5 text-foreground">
                  We provide the platform and the expertise. Your organisation retains
                  control of the environment, employee records and operational workflows.
                </p>
              </div>
            </div>

            <div className="mt-14 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
              {workflow.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="bg-background p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-primary">
                        0{index + 1}
                      </span>
                      <Icon className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                    </div>
                    <h3 className="mt-5 text-[14px] font-medium">{step.title}</h3>
                    <p className="mt-3 text-[12px] leading-[1.75] text-muted-foreground">
                      {step.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <ProductVisual />

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-[11px] text-muted-foreground">
              {audiences.map((audience) => (
                <span key={audience} className="flex items-center gap-2">
                  <Check className="h-3 w-3 text-primary" />
                  {audience}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="deployment" className="section-space border-b border-border hatch-band">
          <div className="site-container">
            <Eyebrow number="02">Customer-controlled deployment</Eyebrow>
            <div className="grid items-start gap-10 md:grid-cols-2 md:gap-20">
              <h2 className="section-title max-w-[500px]">
                Your infrastructure.{" "}
                <br />
                <span className="text-muted-foreground">
                  Your data. Your workflows.
                </span>
              </h2>
              <div className="space-y-5 text-[14px] leading-[1.85] text-muted-foreground">
                <p>
                  Hercules Suite is delivered as an application that runs within the
                  customer&apos;s environment. Rather than requiring organisations to
                  upload employee lists and campaign data to infrastructure managed by
                  Hercules, customers deploy and operate the platform in infrastructure
                  they control.
                </p>
                <p>
                  Hercules provides the application, implementation assistance, technical
                  expertise and support. Your team retains control of employee records,
                  campaign configuration, simulation results, reporting and operational
                  workflows.
                </p>
                <p className="text-[11px] leading-[1.8]">
                  This is an architectural and operational distinction. It is not a claim
                  that any deployment is immune to security risk. Your organisation remains
                  responsible for securing the environment it operates.
                </p>
              </div>
            </div>

            <DeploymentDiagram />
            <DeploymentComparison />

            <div className="mt-10 grid gap-6 border-t border-border pt-8 sm:grid-cols-3">
              {[
                {
                  icon: Database,
                  title: "Employee records",
                  detail: "Managed within your environment, not uploaded to a Hercules-hosted simulation platform.",
                },
                {
                  icon: Activity,
                  title: "Campaign data",
                  detail: "Simulation configuration and interaction records remain under organisational control.",
                },
                {
                  icon: FileCheck2,
                  title: "Reporting",
                  detail: "Analytics, risk trends and compliance evidence are produced for internal use.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-4">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.5} />
                    <div>
                      <h3 className="text-[14px] font-medium">{item.title}</h3>
                      <p className="mt-2 text-[12px] leading-[1.75] text-muted-foreground">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="capabilities" className="section-space border-b border-border">
          <div className="site-container">
            <Eyebrow number="03">Platform capabilities</Eyebrow>
            <div className="grid items-start gap-10 md:grid-cols-2 md:gap-20">
              <h2 className="section-title max-w-[520px]">
                Purpose-built tools for simulation and awareness.
              </h2>
              <p className="text-[14px] leading-[1.85] text-muted-foreground">
                The platform covers the operational workflow from campaign design through
                to reporting. The capabilities below reflect the existing Hercules product,
                adapted to a customer-deployed delivery model.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((capability, index) => {
                const Icon = capability.icon;
                return (
                  <article
                    key={capability.title}
                    className="capability-card rounded-md border border-border bg-card/40 p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded border border-border bg-background/60">
                        <Icon className="h-4 w-4 text-primary" strokeWidth={1.6} />
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-5 text-[16px] font-medium">{capability.title}</h3>
                    <p className="mt-3 text-[12px] leading-[1.8] text-muted-foreground">
                      {capability.description}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-border pt-4">
                      {capability.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-[11px] leading-[1.7]">
                          <Check className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
                          <span className="text-muted-foreground">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>

            <p className="mt-6 max-w-[820px] text-[11px] leading-[1.8] text-muted-foreground">
              Compliance reporting is designed to support evidence requirements for
              frameworks such as NDPR, the CBN Cyber Resilience Framework, ISO 27001
              Annex A.7.2.2, SOC 2 and Kenya&apos;s Data Protection Act. This reflects the
              existing Hercules reporting model and is not a certification claim.
            </p>
          </div>
        </section>

        <section id="why-hercules" className="section-space border-b border-border hatch-band">
          <div className="site-container">
            <Eyebrow number="04">Why Hercules</Eyebrow>
            <h2 className="section-title max-w-[620px]">
              Control without compromise.{" "}
              <br />
              <span className="text-muted-foreground">
                Platform and expertise in one programme.
              </span>
            </h2>

            <div className="mt-12 grid gap-x-16 gap-y-8 md:grid-cols-2">
              {reasons.map((reason, index) => (
                <div key={reason.title} className="flex gap-5 border-t border-border pt-6">
                  <span className="mt-1 font-mono text-[11px] text-primary">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="mb-3 text-[16px]">{reason.title}</h3>
                    <p className="max-w-[400px] text-[13px] leading-[1.8] text-muted-foreground">
                      {reason.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section-space border-b border-border">
          <div className="site-container">
            <Eyebrow number="05">About Hercules Suite</Eyebrow>
            <div className="grid items-start gap-10 md:grid-cols-2 md:gap-20">
              <div>
                <div className="mb-8 flex items-center gap-3">
                  <img
                    src={siteConfig.assets.logoMark}
                    alt=""
                    width={40}
                    height={46}
                    className="h-12 w-10 object-contain"
                  />
                  <div>
                    <p className="text-[16px] font-semibold uppercase tracking-[0.08em]">
                      Hercules <span className="text-primary">Suite</span>
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Cybersecurity products &amp; expertise
                    </p>
                  </div>
                </div>
                <h2 className="section-title">Built by Hercules Suite.</h2>
              </div>

              <div>
                <p className="text-[14px] leading-[1.85] text-muted-foreground">
                  Hercules Suite is a cybersecurity company that develops security products
                  and provides expertise to organisations and security professionals. Its
                  work spans defensive and offensive security domains, with a focus on
                  practical tools and specialist support.
                </p>
                <p className="mt-5 text-[14px] leading-[1.85] text-muted-foreground">
                  The phishing simulation and security awareness platform is one part of
                  the company&apos;s broader security portfolio. Hercules Suite Limited is
                  registered in Nigeria and works with organisations that need capable
                  security tooling and informed implementation.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {[
                    { icon: Building2, label: "Registered in Nigeria" },
                    { icon: Layers3, label: "Defensive & offensive domains" },
                    { icon: ShieldCheck, label: "Customer-deployed delivery" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="border-t border-border pt-4">
                        <Icon className="h-4 w-4 text-primary" strokeWidth={1.5} />
                        <p className="mt-3 text-[11px] leading-[1.6] text-muted-foreground">
                          {item.label}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <Button
                  asChild
                  variant="link"
                  className="mt-7 h-auto p-0 text-[13px] text-foreground"
                >
                  <a href={siteConfig.linkedInUrl} target="_blank" rel="noreferrer">
                    Connect with Hercules Suite on LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section-space relative overflow-hidden hatch-band">
          <div className="site-container relative text-center">
            <p className="mb-6 font-mono text-[11px] uppercase text-primary">
              Customer-deployed. Organisation-managed.
            </p>
            <h2 className="section-title">Take Control of Your Phishing Simulation Programme.</h2>
            <p className="mx-auto mt-6 max-w-[560px] text-[14px] leading-[1.85] text-muted-foreground">
              Bring phishing simulation and security awareness operations into your own
              environment. Talk to Hercules Suite about deployment, platform capabilities
              and implementation.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <CtaButton href={contactHref()}>Contact Hercules Suite</CtaButton>
              <Button asChild variant="outline" className="h-11 rounded-sm px-5 text-[13px]">
                <a href={demoRequestHref()}>
                  Request a Demo
                  <ArrowUpRight />
                </a>
              </Button>
            </div>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="mt-5 inline-block text-[12px] text-muted-foreground transition-colors hover:text-foreground"
            >
              {siteConfig.contactEmail}
            </a>
            <p className="mx-auto mt-8 max-w-[620px] text-[10px] leading-[1.8] text-muted-foreground">
              Hercules Suite is intended for authorised security awareness programmes.
              Simulations should be conducted in line with your organisation&apos;s policies
              and applicable law.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="site-container py-10">
          <div className="flex flex-col justify-between gap-8 md:flex-row">
            <div className="max-w-[300px]">
              <a href="#overview" aria-label="Hercules Suite home">
                <HerculesBrand />
              </a>
              <p className="mt-4 text-[11px] leading-[1.8] text-muted-foreground">
                Customer-deployed phishing simulation and security awareness software,
                with implementation expertise and support.
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap gap-x-6 gap-y-3 text-[12px] text-muted-foreground"
            >
              {navigation.map((item) => (
                <Button
                  key={item.id}
                  asChild
                  variant="link"
                  className="h-auto p-0 text-[12px] font-normal text-muted-foreground"
                >
                  <a href={`#${item.id}`}>{item.label}</a>
                </Button>
              ))}
              <Button
                asChild
                variant="link"
                className="h-auto p-0 text-[12px] font-normal text-muted-foreground"
              >
                <a href={contactHref()}>Contact</a>
              </Button>
            </nav>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-border pt-6 text-[11px] text-muted-foreground sm:flex-row sm:items-center">
            <span>
              © {new Date().getFullYear()} Hercules Suite Limited · CAC 9402599. All
              rights reserved.
            </span>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Mail className="h-3.5 w-3.5" />
                {siteConfig.contactEmail}
              </a>
              <a
                href={siteConfig.linkedInUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
