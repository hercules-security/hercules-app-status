import {
  ArrowRight,
  BarChart3,
  BookOpen,
  LifeBuoy,
  LockKeyhole,
  Send,
  Server,
  Settings2,
  ShieldCheck,
  Users,
} from "lucide-react";

import { siteConfig } from "@/lib/site-config";

const provided = [
  { icon: Server, label: "The Hercules application" },
  { icon: Settings2, label: "Implementation assistance" },
  { icon: BookOpen, label: "Technical expertise" },
  { icon: LifeBuoy, label: "Ongoing support" },
];

const environment = [
  {
    icon: Server,
    title: "Hercules application",
    detail: "Deployed inside infrastructure you control.",
  },
  {
    icon: Users,
    title: "Employee records",
    detail: "Email lists and target groups stay with your organisation.",
  },
  {
    icon: Send,
    title: "Campaign execution",
    detail: "Simulations are configured and run by your team.",
  },
  {
    icon: BarChart3,
    title: "Analytics and reports",
    detail: "Results, risk trends and compliance evidence remain internal.",
  },
];

export function DeploymentDiagram() {
  return (
    <div className="architecture-shell mt-12 rounded-md border border-border p-4 md:p-6">
      <div className="grid items-stretch gap-4 lg:grid-cols-[230px_minmax(0,1fr)]">
        <div className="flex flex-col rounded-md border border-primary/25 bg-primary/[0.06] p-5">
          <div className="flex items-center gap-3">
            <img
              src={siteConfig.assets.logoMark}
              alt=""
              width={28}
              height={32}
              className="h-8 w-7 object-contain"
            />
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-primary">
                Hercules Suite provides
              </p>
              <p className="mt-1 text-[13px] text-muted-foreground">
                Software and expertise
              </p>
            </div>
          </div>

          <ul className="mt-6 space-y-4">
            {provided.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label} className="flex items-center gap-3 text-[12px]">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-primary/25 bg-background/40">
                    <Icon className="h-3.5 w-3.5 text-primary" strokeWidth={1.6} />
                  </span>
                  <span className="text-muted-foreground">{item.label}</span>
                </li>
              );
            })}
          </ul>

          <div className="mt-auto hidden items-center gap-2 pt-6 text-[10px] font-mono uppercase tracking-[0.12em] text-muted-foreground lg:flex">
            <span>Deployed into your environment</span>
            <ArrowRight className="h-3.5 w-3.5 text-primary" />
          </div>
        </div>

        <div className="relative overflow-hidden rounded-md border border-border bg-background/50 p-5">
          <div className="absolute inset-0 abstract-grid opacity-30" aria-hidden="true" />

          <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-muted-foreground">
                Customer-controlled environment
              </p>
              <p className="mt-1 text-[15px] text-foreground">Your infrastructure. Your data.</p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-success">
              <LockKeyhole className="h-3 w-3" />
              Organisation-managed
            </span>
          </div>

          <div className="relative mt-4 grid gap-3 sm:grid-cols-2">
            {environment.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="architecture-node p-4">
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-primary" strokeWidth={1.6} />
                    <p className="text-[12px] font-medium text-foreground">{item.title}</p>
                  </div>
                  <p className="mt-2 text-[11px] leading-[1.65] text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="relative mt-4 flex items-start gap-2.5 border-t border-border pt-4">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" strokeWidth={1.6} />
            <p className="text-[11px] leading-[1.7] text-muted-foreground">
              The platform is designed so employee records, campaign configuration and
              simulation results remain in the environment your organisation operates.
            </p>
          </div>
        </div>
      </div>

      <p className="mt-4 text-[10px] leading-relaxed text-muted-foreground">
        Illustrative architecture. Deployment topology and infrastructure choices vary by
        organisation.
      </p>
    </div>
  );
}
