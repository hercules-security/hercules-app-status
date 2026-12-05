import { useState } from "react";

import { siteConfig } from "@/lib/site-config";

export function HerculesBrand({ compact = false }: { compact?: boolean }) {
  const [failed, setFailed] = useState(false);

  return (
    <span className="flex items-center gap-3">
      {!failed && (
        <img
          src={siteConfig.assets.logoMark}
          alt=""
          width={32}
          height={38}
          className="h-9 w-8 object-contain"
          onError={() => setFailed(true)}
        />
      )}
      <span className="flex flex-col text-left leading-none">
        <span className="text-[15px] font-semibold uppercase tracking-[0.08em] text-foreground">
          Hercules <span className="text-primary">Suite</span>
        </span>
        {!compact && (
          <span className="mt-1 text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
            Phishing Simulation &amp; Awareness
          </span>
        )}
      </span>
    </span>
  );
}
