import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

import { CtaButton } from "@/components/CtaButton";
import { HerculesBrand } from "@/components/HerculesBrand";
import { Button } from "@/components/ui/button";
import { aboutNavigation, navigation } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const isAbout =
    pathname === aboutNavigation.path || pathname === `${aboutNavigation.path}/`;
  const sectionHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="site-container flex h-[72px] items-center justify-between gap-4">
        <Link
          to="/"
          aria-label="Hercules Suite home"
          onClick={() => {
            closeMenu();
            if (isHome) window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <HerculesBrand />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <Button
              key={item.id}
              variant="link"
              asChild
              className="h-auto p-0 text-[12px] font-normal text-muted-foreground hover:text-foreground hover:no-underline"
            >
              <a href={sectionHref(item.id)}>{item.label}</a>
            </Button>
          ))}
          <Button
            variant="link"
            asChild
            className={cn(
              "h-auto p-0 text-[12px] font-normal hover:no-underline",
              isAbout
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Link to={aboutNavigation.path}>{aboutNavigation.label}</Link>
          </Button>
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
              onClick={closeMenu}
            >
              <a href={sectionHref(item.id)}>{item.label}</a>
            </Button>
          ))}
          <Button
            asChild
            variant="ghost"
            className={cn("justify-start", isAbout && "text-foreground")}
            onClick={closeMenu}
          >
            <Link to={aboutNavigation.path}>{aboutNavigation.label}</Link>
          </Button>

          <div className="mt-3" onClick={closeMenu}>
            <CtaButton />
          </div>
        </nav>
      )}
    </header>
  );
}
