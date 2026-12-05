import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { demoRequestHref } from "@/lib/site-config";

export function CtaButton({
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
