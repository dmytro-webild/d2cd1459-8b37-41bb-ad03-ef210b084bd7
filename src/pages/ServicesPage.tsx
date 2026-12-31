import PageHeader from "@/components/sections/hero/PageHeader";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import PricingTrayPlans from "@/components/sections/pricing/PricingTrayPlans";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import {
  FAQ_HELP,
  FAQ_ITEMS,
  PRICING_ENTERPRISE,
  PRICING_PLANS,
  SERVICES_BENTO,
  SITE,
} from "@/data/siteContent";

export default function ServicesPage() {
  return (
    <>
      <ScrollToneBackdrop />

      <div id="services-hero" data-webild-section="PageHeader" data-section="services-hero">
        <PageHeader
          tag="Our services"
          title="Residential, commercial and"
          highlight="specialised cleaning"
          description="Cleaning services for homes, businesses and commercial properties across Harare."
          primaryButton={{
            text: "Request a Cleaning Quote",
            href: "/contact",
          }}
          secondaryButton={{
            text: "View Our Work",
            href: "/our-work",
          }}
        />
      </div>

      <div id="services-bento" data-webild-section="FeaturesBentoWidgets" data-section="services-bento" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="16 services across 3 groups"
          title="Tailored care for every space"
          description="From everyday home upkeep and office cleaning to post-construction handovers and fumigation."
          backgroundImageSrc={SITE.servicesBackgroundSrc}
          items={SERVICES_BENTO}
        />
      </div>

      <div id="services-pricing" data-webild-section="PricingTrayPlans" data-section="services-pricing">
        <PricingTrayPlans
          tag="Custom Quotes"
          title="Cleaning quotes for"
          highlight="every space"
          description="Every job in Harare is priced to your property, service type and scope."
          items={PRICING_PLANS}
          enterprise={PRICING_ENTERPRISE}
        />
      </div>

      <div id="services-faq" data-webild-section="FaqTrayAccordion" data-section="services-faq">
        <FaqTrayAccordion
          tag="Questions"
          title="Before"
          highlight="you book"
          items={FAQ_ITEMS}
          help={FAQ_HELP}
        />
      </div>
    </>
  );
}
