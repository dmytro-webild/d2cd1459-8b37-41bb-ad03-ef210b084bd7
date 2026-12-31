import { useMemo, useState } from "react";
import PageHeader from "@/components/sections/hero/PageHeader";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import PricingTrayPlans from "@/components/sections/pricing/PricingTrayPlans";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import {
  PRICING_ENTERPRISE,
  PRICING_PLANS,
  SERVICES_BENTO,
  SITE,
  WORK_ITEMS,
} from "@/data/siteContent";

const FILTERS = ["All", "Residential", "Commercial", "Specialised", "Hospitality"] as const;

export default function OurWorkPage() {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>("All");

  const filteredItems = useMemo(
    () =>
      activeFilter === "All"
        ? WORK_ITEMS
        : WORK_ITEMS.filter((item) => item.tag === activeFilter),
    [activeFilter],
  );

  return (
    <>
      <ScrollToneBackdrop />

      <div id="work-hero" data-webild-section="PageHeader" data-section="work-hero">
        <PageHeader
          tag="Our work"
          title="Spaces cleaned"
          highlight="across Harare"
          description="Explore our residential, commercial, hospitality and specialised cleaning work prepared for homes and businesses in Harare."
          primaryButton={{
            text: "Request a Cleaning Quote",
            href: "/contact",
          }}
          secondaryButton={{
            text: "Explore Our Services",
            href: "/services",
          }}
        />
      </div>

      <div id="work-gallery" data-webild-section="GalleryTiltCards" data-section="work-gallery">
        <div className="mx-auto flex w-[var(--container)] flex-wrap items-center justify-center gap-2 pt-2">
          {FILTERS.map((filter) => {
            const selected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveFilter(filter)}
                className={`min-h-[40px] cursor-pointer rounded-full px-4 py-1.5 text-[length:var(--text-label)] leading-[1.4] transition-colors duration-300 ${
                  selected
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-card-foreground hover:bg-secondary"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
        <GalleryTiltCards
          className="pt-[clamp(1.75rem,3vw,2.5rem)]"
          linkLabel="Request this service"
          title={activeFilter === "All" ? "Featured projects" : `${activeFilter} cleaning`}
          items={filteredItems}
        />
      </div>

      <div id="work-services" data-webild-section="FeaturesBentoWidgets" data-section="work-services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Our capabilities"
          title="From homes to commercial buildings"
          description="Covering everyday residential upkeep, workplace hygiene, glass care and handover cleans."
          backgroundImageSrc={SITE.servicesBackgroundSrc}
          items={SERVICES_BENTO}
        />
      </div>

      <div id="work-quotes" data-webild-section="PricingTrayPlans" data-section="work-quotes">
        <PricingTrayPlans
          tag="Custom Quotes"
          title="Ready to book"
          highlight="your space?"
          description="Share your property type and scope to arrange a tailored quote in Harare."
          items={PRICING_PLANS}
          enterprise={PRICING_ENTERPRISE}
        />
      </div>
    </>
  );
}
