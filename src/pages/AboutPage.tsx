import PageHeader from "@/components/sections/hero/PageHeader";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import {
  ABOUT_PILLARS,
  ABOUT_WORK_PHOTOS,
  FAQ_HELP,
  FAQ_ITEMS,
} from "@/data/siteContent";

export default function AboutPage() {
  return (
    <>
      <ScrollToneBackdrop />

      <div id="about-hero" data-webild-section="PageHeader" data-section="about-hero">
        <PageHeader
          tag="About Hygiene Force"
          title="Committed to"
          highlight="Cleaner Spaces."
          description="Hygiene Force serves Harare with a clear mission to support cleaner spaces and healthier lives across homes, businesses and commercial properties."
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

      <div id="about-pillars" data-webild-section="AboutStatementIconRow" data-section="about-pillars" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="Cleaning services and practical surface care for homes, workplaces and managed properties in Harare."
          items={ABOUT_PILLARS}
        />
      </div>

      <div id="about-work-photos" data-webild-section="GalleryTiltCards" data-section="about-work-photos">
        <GalleryTiltCards
          tag="On the job"
          title="Our cleaning care in action"
          description="A closer look at the residential, commercial and specialised work we carry out across Harare."
          linkLabel="View all work"
          items={ABOUT_WORK_PHOTOS}
        />
      </div>

      <div id="about-faq" data-webild-section="FaqTrayAccordion" data-section="about-faq">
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
