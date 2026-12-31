import { useEffect, useState } from "react";
import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import ProductShopChipTray from "@/components/sections/product/ProductShopChipTray";
import PricingTrayPlans from "@/components/sections/pricing/PricingTrayPlans";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactVisitPhotoTray from "@/components/sections/contact/ContactVisitPhotoTray";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";
import { hasIntroPlayed, markIntroPlayed } from "@/components/kit/introState";
import {
  ABOUT_PILLARS,
  CONTACT_COPY,
  FAQ_HELP,
  FAQ_ITEMS,
  PRICING_ENTERPRISE,
  PRICING_PLANS,
  PRODUCT_ITEMS,
  SERVICES_BENTO,
  SITE,
  WORK_ITEMS,
} from "@/data/siteContent";

export default function HomePage() {
  const [playIntro] = useState(() => !hasIntroPlayed());

  useEffect(() => {
    markIntroPlayed();
  }, []);

  return (
    <>
      <ScrollToneBackdrop />

      {playIntro && <LoaderChipFill label={SITE.brand} />}

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Hygiene Force Harare"
          title={SITE.tagline}
          description="Professional cleaning for homes, businesses and commercial properties in Harare."
          primaryButton={{
            text: "Request a Cleaning Quote",
            href: "/contact",
          }}
          secondaryButton={{
            text: "Explore Our Services",
            href: "/services",
          }}
          imageSrc={SITE.heroImageSrc}
          imageAlt={SITE.tagline}
          introDelay={playIntro ? 1.2 : 0}
          kpis={[
            { label: "Service groups", value: "3" },
            { label: "Listed services", value: "16" },
            { label: "City served", value: "Harare" },
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="Committed to cleaner spaces. Hygiene Force serves Harare with a clear mission to support cleaner spaces and healthier lives."
          items={ABOUT_PILLARS}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Our services"
          title="Residential, commercial and specialised cleaning"
          description="Cleaning services for homes, businesses and commercial properties across Harare."
          backgroundImageSrc={SITE.servicesBackgroundSrc}
          items={SERVICES_BENTO}
        />
      </div>

      <div id="gallery-tilt-cards" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="gallery-tilt-cards">
        <GalleryTiltCards
          linkLabel="Request this service"
          title="Spaces cleaned across Harare"
          items={WORK_ITEMS}
        />
      </div>

      <div id="product-shop-chip-tray" data-webild-section="ProductShopChipTray" data-webild-section-id="ProductShopChipTray-1" data-section="product-shop-chip-tray">
        <ProductShopChipTray
          buyText="Enquire now"
          soldOutText="Sold out"
          title="Hygiene Force DIP Ultra Cleaner"
          items={PRODUCT_ITEMS}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTrayPlans" data-webild-section-id="PricingTrayPlans-1" data-section="pricing">
        <PricingTrayPlans
          tag="Custom Quotes"
          title="Cleaning quotes for"
          highlight="every space"
          description="Every job in Harare is priced to your property, service type and scope."
          items={PRICING_PLANS}
          enterprise={PRICING_ENTERPRISE}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Questions"
          title="Before"
          highlight="you book"
          items={FAQ_ITEMS}
          help={FAQ_HELP}
        />
      </div>

      <div id="contact-visit-photo-tray" data-webild-section="ContactVisitPhotoTray" data-webild-section-id="ContactVisitPhotoTray-1" data-section="contact-visit-photo-tray">
        <ContactVisitPhotoTray {...CONTACT_COPY} />
      </div>
    </>
  );
}
