import type { ReactNode } from "react";

export function Eyebrow({ number, children }: { number: string; children: ReactNode }) {
  return (
    <p className="mb-6 flex items-center gap-3 text-[11px] font-mono uppercase text-muted-foreground">
      <span className="text-primary">{number}</span>
      <span className="h-px w-6 bg-border" />
      {children}
    </p>
  );
}
