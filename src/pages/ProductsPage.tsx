import PageHeader from "@/components/sections/hero/PageHeader";
import ProductShopChipTray from "@/components/sections/product/ProductShopChipTray";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import ContactVisitPhotoTray from "@/components/sections/contact/ContactVisitPhotoTray";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import { CONTACT_COPY, PRODUCT_ITEMS } from "@/data/siteContent";

export default function ProductsPage() {
  return (
    <>
      <ScrollToneBackdrop />

      <div id="products-hero" data-webild-section="PageHeader" data-section="products-hero">
        <PageHeader
          tag="Cleaning products"
          title="Hygiene Force"
          highlight="DIP Ultra Cleaner"
          description="Practical 750ml cleaning solutions offered alongside our services for everyday toilet, kitchen and household surface hygiene."
          primaryButton={{
            text: "Enquire About Products",
            href: "#product-enquiry",
          }}
          secondaryButton={{
            text: "Explore Our Services",
            href: "/services",
          }}
        />
      </div>

      <div id="products-catalog" data-webild-section="ProductShopChipTray" data-section="products-catalog">
        <ProductShopChipTray
          tag="750ml Bottle"
          title="Surface cleaning"
          highlight="range"
          description="Send an enquiry to ask about current pricing and availability in Harare."
          buyText="Enquire now"
          soldOutText="Sold out"
          items={PRODUCT_ITEMS}
        />
      </div>

      <div id="products-uses" data-webild-section="AboutStatementIconRow" data-section="products-uses" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="One practical cleaning solution for everyday hygiene across your home or workplace."
          items={[
            {
              icon: "droplets",
              title: "Toilet surfaces",
              description: "Formulated for toilet cleaning and routine bathroom surface hygiene.",
            },
            {
              icon: "sparkles",
              title: "Kitchen surfaces",
              description: "Suitable for cleaning kitchen areas and everyday food-prep surroundings.",
            },
            {
              icon: "home",
              title: "Household surfaces",
              description: "Supplied in a 750ml bottle for regular cleaning around the home.",
            },
          ]}
        />
      </div>

      <div id="product-enquiry" data-webild-section="ContactVisitPhotoTray" data-section="product-enquiry">
        <ContactVisitPhotoTray
          {...CONTACT_COPY}
          tag="Product Enquiry"
          title="Ask about"
          highlight="DIP Ultra Cleaner"
          messageLabel="Tell us which surfaces or quantity you need"
        />
      </div>
    </>
  );
}
