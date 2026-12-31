import PageHeader from "@/components/sections/hero/PageHeader";
import ContactVisitPhotoTray from "@/components/sections/contact/ContactVisitPhotoTray";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import { CONTACT_COPY, FAQ_HELP, FAQ_ITEMS } from "@/data/siteContent";

export default function ContactPage() {
  return (
    <>
      <ScrollToneBackdrop />

      <div id="contact-hero" data-webild-section="PageHeader" data-section="contact-hero">
        <PageHeader
          tag="Contact"
          title="Ready for a"
          highlight="cleaner space?"
          description="Request a custom cleaning quote, ask about Hygiene Force DIP Ultra Cleaner or reach our Harare team directly."
        />
      </div>

      <div id="contact-form" data-webild-section="ContactVisitPhotoTray" data-section="contact-form">
        <ContactVisitPhotoTray
          {...CONTACT_COPY}
          tag="Get in touch"
          title="Send an"
          highlight="enquiry"
          className="pt-[clamp(1rem,2.5vw,2rem)]"
        />
      </div>

      <div id="faq" data-webild-section="FaqTrayAccordion" data-section="faq">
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
