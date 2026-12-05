const rows = [
  {
    area: "Application hosting",
    hosted: "Simulation infrastructure operated by the vendor.",
    deployed: "The Hercules application runs in the customer's own environment.",
  },
  {
    area: "Employee information",
    hosted: "Employee lists and campaign data are provided to the hosted platform.",
    deployed: "Employee records remain in the customer-controlled environment.",
  },
  {
    area: "Campaign operations",
    hosted: "Campaigns are configured and managed through the vendor's platform.",
    deployed: "Campaign configuration, scheduling and participation are organisation-managed.",
  },
  {
    area: "Infrastructure costs",
    hosted: "Vendor infrastructure is shared across customers and reflected in the service model.",
    deployed:
      "The customer provisions and bears the cost of its own deployment environment.",
  },
  {
    area: "Analytics and reporting",
    hosted: "Reporting is generated within the vendor-hosted platform.",
    deployed: "Analytics, exports and compliance evidence remain internal to the organisation.",
  },
  {
    area: "Expertise and support",
    hosted: "Platform support and vendor-managed operations.",
    deployed:
      "Hercules provides the software, implementation assistance, technical expertise and support.",
  },
];

export function DeploymentComparison() {
  return (
    <div className="mt-10">
      <div className="overflow-x-auto rounded-md border border-border">
        <table className="w-full min-w-[820px] border-collapse text-left">
          <thead>
            <tr className="border-b border-border bg-secondary/40">
              <th className="w-[210px] px-5 py-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                Operating model
              </th>
              <th className="px-5 py-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                Centrally hosted model
              </th>
              <th className="px-5 py-4 font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
                Customer-deployed Hercules
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.area} className="border-b border-border last:border-0">
                <td className="px-5 py-5 align-top text-[12px] font-semibold text-foreground">
                  {row.area}
                </td>
                <td className="px-5 py-5 align-top text-[12px] leading-[1.75] text-muted-foreground">
                  {row.hosted}
                </td>
                <td className="bg-primary/[0.025] px-5 py-5 align-top text-[12px] leading-[1.75] text-foreground">
                  {row.deployed}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 max-w-[760px] text-[11px] leading-[1.8] text-muted-foreground">
        Both delivery models can be operated responsibly. The customer-deployed model is
        intended for organisations that want direct control over employee data and the
        infrastructure used for simulation activity.
      </p>
    </div>
  );
}
