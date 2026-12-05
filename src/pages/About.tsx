import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Layers3,
  ShieldCheck,
} from "lucide-react";

import { CtaButton } from "@/components/CtaButton";
import { Eyebrow } from "@/components/Eyebrow";
import { Button } from "@/components/ui/button";
import { contactHref, founder, siteConfig } from "@/lib/site-config";

const companyFacts = [
  { icon: Layers3, label: "Defensive & offensive domains" },
  { icon: ShieldCheck, label: "Customer-deployed delivery" },
];

const founderHighlights = [
  "Former security professional at Flutterwave, protecting payment infrastructure processing billions in transactions",
  "Responsible vulnerability disclosures acknowledged by a UK government reporting programme",
  "Participant in public and private VDP programs, reported 30+ vulnerabilities to enterprises and Government institutions across global web properties.",
];

function useAboutMetadata() {
  useEffect(() => {
    const previousTitle = document.title;
    const updates: Array<() => void> = [];

    const updateMeta = (selector: string, attribute: string, value: string) => {
      const element = document.querySelector(selector);
      if (!element) return;
      const previous = element.getAttribute(attribute);
      element.setAttribute(attribute, value);
      updates.push(() => {
        if (previous === null) element.removeAttribute(attribute);
        else element.setAttribute(attribute, previous);
      });
    };

    document.title = "About Hercules Suite | Security Products and Expertise";
    updateMeta(
      'meta[name="description"]',
      "content",
      "Learn about Hercules Suite Limited and meet founder Odunayo Alo, an offensive security practitioner building customer-deployed phishing simulation and security awareness capability.",
    );
    updateMeta('link[rel="canonical"]', "href", "https://app.herculessuite.io/about");
    updateMeta(
      'meta[property="og:title"]',
      "content",
      "About Hercules Suite | Security Products and Expertise",
    );
    updateMeta(
      'meta[property="og:description"]',
      "content",
      "Learn about Hercules Suite Limited and meet founder Odunayo Alo, an offensive security practitioner building customer-deployed phishing simulation and security awareness capability.",
    );
    updateMeta('meta[property="og:url"]', "content", "https://app.herculessuite.io/about");
    updateMeta(
      'meta[name="twitter:title"]',
      "content",
      "About Hercules Suite | Security Products and Expertise",
    );
    updateMeta(
      'meta[name="twitter:description"]',
      "content",
      "Learn about Hercules Suite Limited and meet founder Odunayo Alo, an offensive security practitioner building customer-deployed phishing simulation and security awareness capability.",
    );

    return () => {
      document.title = previousTitle;
      updates.forEach((restore) => restore());
    };
  }, []);
}

export default function About() {
  useAboutMetadata();

  return (
    <main id="main-content" className="pt-[72px]">
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 scene-grid opacity-40" aria-hidden="true" />
        <div className="site-container relative py-16 md:py-24">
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

              <h1 className="hero-title max-w-[540px]">Built by Hercules Suite.</h1>
              <p className="mt-7 max-w-[520px] text-[15px] leading-[1.8] text-muted-foreground">
                A cybersecurity company developing security products and providing
                specialist expertise to organisations and security professionals.
              </p>
            </div>

            <div className="space-y-5 text-[14px] leading-[1.85] text-muted-foreground">
              <p>
                Hercules Suite is a cybersecurity company that develops security products
                and provides expertise to organisations and security professionals. Its
                work spans defensive and offensive security domains, with a focus on
                practical tools and specialist support.
              </p>
              <p>
                The phishing simulation and security awareness platform is one part of the
                company&apos;s broader security portfolio. Hercules Suite Limited is
                registered in Nigeria and works with organisations that need capable
                security tooling and informed implementation.
              </p>
              <Button
                asChild
                variant="link"
                className="h-auto p-0 text-[13px] text-foreground"
              >
                <a href={siteConfig.linkedInUrl} target="_blank" rel="noreferrer">
                  Connect with Hercules Suite on LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </Button>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {companyFacts.map((fact) => {
              const Icon = fact.icon;
              return (
                <div key={fact.label} className="border-t border-border pt-4">
                  <Icon className="h-4 w-4 text-primary" strokeWidth={1.5} />
                  <p className="mt-3 text-[11px] leading-[1.6] text-muted-foreground">
                    {fact.label}
                  </p>
                </div>
              );
            })}
          </div>

          <a
            href={siteConfig.phantomUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Phantom, our adversary emulation framework, at phantom.herculessuite.io"
            className="group mt-10 flex flex-col gap-5 rounded-md border border-border bg-card/40 p-5 transition-colors hover:border-primary/60 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-border bg-white">
                <img
                  src={siteConfig.assets.phantomIcon}
                  alt=""
                  width={26}
                  height={33}
                  className="h-7 w-auto object-contain"
                />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
                  Product · Adversary emulation
                </p>
                <p className="mt-1.5 text-[15px] font-medium">Phantom</p>
                <p className="mt-1 text-[12px] leading-[1.7] text-muted-foreground">
                  Our adversary emulation framework.
                </p>
              </div>
            </div>
            <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground transition-colors group-hover:text-foreground">
              phantom.herculessuite.io
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </a>
        </div>
      </section>

      <section className="section-space border-b border-border">
        <div className="site-container">
          <div className="grid items-start gap-10 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-16">
            <div>
              <figure className="overflow-hidden rounded-md border border-border bg-card">
                <img
                  src={founder.image}
                  alt={`${founder.name}, ${founder.title}`}
                  width={400}
                  height={400}
                  className="aspect-square w-full object-cover"
                />
                <figcaption className="border-t border-border p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
                    Founder
                  </p>
                  <p className="mt-2 text-[16px] font-medium">{founder.name}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Hercules Suite Limited
                  </p>
                </figcaption>
              </figure>

              <div className="mt-4 flex flex-wrap gap-2">
                {founder.credentialsList.map((credential) => (
                  <span
                    key={credential}
                    className="rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
                  >
                    {credential}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <Eyebrow number="06">Founder</Eyebrow>
              <h2 className="section-title max-w-[560px]">{founder.displayName}</h2>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                {founder.credentials}
              </p>
              <p className="mt-1 text-[13px] text-muted-foreground">{founder.title}</p>

              <p className="mt-8 max-w-[720px] text-[15px] leading-[1.9] text-muted-foreground">
                Offensive security practitioner specializing in penetration testing, red
                team operations, and offensive tooling development. He founded Hercules
                Suite LTD to make advanced offensive and defensive security capabilities
                more accessible to legitimate practitioners, particularly across Africa
                and other underserved markets.
              </p>

              <div className="mt-8 border-t border-border pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  Selected background
                </p>
                <ul className="mt-5 space-y-4">
                  {founderHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-[13px] leading-[1.8]"
                    >
                      <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span className="text-muted-foreground">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <CtaButton />
                <Button asChild variant="outline" className="h-11 rounded-sm px-5 text-[13px]">
                  <a href="/#platform">
                    Explore the platform
                    <ArrowUpRight />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space hatch-band">
        <div className="site-container text-center">
          <p className="mb-6 font-mono text-[11px] uppercase text-primary">
            Customer-deployed. Organisation-managed.
          </p>
          <h2 className="section-title">Take Control of Your Phishing Simulation Programme.</h2>
          <p className="mx-auto mt-6 max-w-[560px] text-[14px] leading-[1.85] text-muted-foreground">
            Bring phishing simulation and security awareness operations into your own
            environment. Talk to Hercules Suite about deployment, platform capabilities and
            implementation.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <CtaButton href={contactHref()}>Contact Hercules Suite</CtaButton>
            <Button asChild variant="outline" className="h-11 rounded-sm px-5 text-[13px]">
              <Link to="/">
                <ArrowLeft />
                Back to overview
              </Link>
            </Button>
          </div>
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="mt-5 inline-block text-[12px] text-muted-foreground transition-colors hover:text-foreground"
          >
            {siteConfig.contactEmail}
          </a>
        </div>
      </section>
    </main>
  );
}
