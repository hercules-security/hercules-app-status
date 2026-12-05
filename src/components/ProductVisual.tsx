import { useState } from "react";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const productImages = [
  {
    src: "/assets/product/hercules-dashboard.png",
    alt: "Hercules Suite analytics dashboard showing campaign exposure, employee risk score and recent campaign results",
    label: "Analytics dashboard",
    detail:
      "Campaign exposure, human risk scoring and recent simulation results in one operational view.",
  },
  {
    src: "/assets/product/hercules-campaign-builder.png",
    alt: "Hercules Suite campaign builder with template, sender, red flag, target and schedule steps",
    label: "Campaign builder",
    detail:
      "Configure the campaign, template, sender, red flags, target audience and delivery schedule.",
  },
  {
    src: "/assets/product/hercules-launch-readiness.png",
    alt: "Hercules Suite launch readiness checklist for sending domains and mail gateway whitelisting",
    label: "Launch readiness",
    detail:
      "A guided checklist for sending domains, mail gateway whitelisting and report-phish intake.",
  },
  {
    src: "/assets/product/hercules-risk-compliance.png",
    alt: "Hercules Suite risk and compliance reporting view with audit evidence export",
    label: "Risk and compliance",
    detail:
      "Human risk reporting, compliance completion metrics and audit evidence exports.",
  },
  {
    src: "/assets/product/hercules-behaviour-trends.png",
    alt: "Hercules Suite behaviour trend charts showing falling click rates and rising suspicious-email reports",
    label: "Behaviour trends",
    detail:
      "Track click, submission and report rates across campaign waves to see whether awareness is improving.",
  },
];

export function ProductVisual() {
  const [current, setCurrent] = useState(0);
  const [selectedImage, setSelectedImage] = useState<(typeof productImages)[number] | null>(null);

  const previous = () => {
    setCurrent((index) => (index === 0 ? productImages.length - 1 : index - 1));
  };

  const next = () => {
    setCurrent((index) => (index === productImages.length - 1 ? 0 : index + 1));
  };

  const image = productImages[current];

  return (
    <>
      <figure className="product-visual mt-12 w-full overflow-hidden rounded-md border border-border">
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3 text-[11px] font-mono text-muted-foreground">
          <span>HERCULES SUITE / PRODUCT OVERVIEW</span>
          <span className="hidden sm:block">CUSTOMER IDENTIFIERS REDACTED</span>
        </div>

        <div className="group relative">
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            loading="lazy"
            onClick={() => setSelectedImage(image)}
            className="block h-auto w-full cursor-zoom-in object-contain"
          />

          <button
            type="button"
            onClick={previous}
            aria-label="Previous product image"
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md border border-white/20 bg-black/70 text-2xl text-white transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next product image"
            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md border border-white/20 bg-black/70 text-2xl text-white transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            ›
          </button>

          <div className="absolute bottom-4 right-4 rounded bg-black/75 px-3 py-1.5 font-mono text-[11px] text-white">
            {String(current + 1).padStart(2, "0")} / {String(productImages.length).padStart(2, "0")}
          </div>
        </div>

        <figcaption className="flex flex-col gap-1 border-t border-border px-5 py-4 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>
            <span className="font-medium text-foreground">{image.label}.</span> {image.detail}
          </span>
          <span className="shrink-0 font-mono">PRODUCT INTERFACE</span>
        </figcaption>
      </figure>

      <Dialog
        open={selectedImage !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedImage(null);
        }}
      >
        <DialogContent className="h-[92vh] max-h-[92vh] w-[96vw] max-w-[96vw] border border-white/15 bg-[#08090c] p-3">
          <DialogTitle className="sr-only">
            {selectedImage?.alt || "Hercules Suite product screenshot"}
          </DialogTitle>

          {selectedImage && (
            <div className="flex h-full w-full items-center justify-center overflow-hidden">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
