import { Link, useLocation } from "react-router-dom";
import { Linkedin, Mail } from "lucide-react";

import { HerculesBrand } from "@/components/HerculesBrand";
import { Button } from "@/components/ui/button";
import { aboutNavigation, contactHref, navigation, siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const sectionHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <footer className="border-t border-border">
      <div className="site-container py-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div className="max-w-[300px]">
            <Link
              to="/"
              aria-label="Hercules Suite home"
              onClick={() => {
                if (isHome) window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <HerculesBrand />
            </Link>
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
                <a href={sectionHref(item.id)}>{item.label}</a>
              </Button>
            ))}
            <Button
              asChild
              variant="link"
              className="h-auto p-0 text-[12px] font-normal text-muted-foreground"
            >
              <Link to={aboutNavigation.path}>{aboutNavigation.label}</Link>
            </Button>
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
            © {new Date().getFullYear()} Hercules Suite Limited · CAC 9402599. All rights
            reserved.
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
  );
}
