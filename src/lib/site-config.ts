export const siteConfig = {
  name: "Hercules Suite",
  contactEmail: "support@herculessuite.io",
  linkedInUrl: "https://www.linkedin.com/company/herculessuite",
  phantomUrl: "https://phantom.herculessuite.io",
  assets: {
    logoMark: "/assets/branding/hercules-mark.svg",
    heroVisual: "/assets/product/hercules-dashboard.png",
    phantomIcon: "/assets/branding/phantom-icon.png",
  },
} as const;

export const founder = {
  name: "Odunayo Alo",
  displayName: "ODUNAYO ALO.",
  credentials: "CRTO | CPTS | CRTA | Others",
  credentialsList: ["CRTO", "CPTS", "CRTA", "Others"],
  title: "Founder, Hercules Suite",
  image: "/assets/about/odunayo-alo.jpg",
} as const;

export function demoRequestHref(email: string = siteConfig.contactEmail) {
  const subject = encodeURIComponent("Hercules Suite — demo request");
  const body = encodeURIComponent(
    [
      "Hello Hercules Suite,",
      "",
      "I would like to discuss a customer-deployed phishing simulation and security awareness programme.",
      "",
      "Organisation:",
      "Name:",
      "Role:",
      "Preferred deployment environment:",
      "",
      "Thank you.",
    ].join("\n"),
  );

  return `mailto:${email}?subject=${subject}&body=${body}`;
}

export function contactHref(email: string = siteConfig.contactEmail) {
  return `mailto:${email}?subject=${encodeURIComponent("Hercules Suite — enquiry")}`;
}

export const navigation = [
  { label: "Overview", id: "overview" },
  { label: "Deployment", id: "deployment" },
  { label: "Platform", id: "platform" },
  { label: "Capabilities", id: "capabilities" },
  { label: "Why Hercules", id: "why-hercules" },
] as const;

export const aboutNavigation = {
  label: "About",
  path: "/about",
} as const;
