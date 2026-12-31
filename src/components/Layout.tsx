import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="white" data-pattern="haze">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="Hygiene Force"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Products",
              href: "#product-shop-chip-tray"
            },
            {
              name: "Our Work",
              href: "#gallery-tilt-cards"
            },
            {
              name: "Contact",
              href: "#contact-visit-photo-tray"
            }
          ]}
          cta={{
            text: "Get a Quote",
            href: "#contact-visit-photo-tray"
          }}
          introDelay={1.2}
          logoSrc="https://storage.googleapis.com/webild/users/user_3NQcOaDk8NpkhCbsZnZ2orS19Lh/uploaded-1798722601759-3inv4qv9.jpg"
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="white" data-pattern="haze">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="Hygiene Force"
          wordmark="Hygiene Force"
          columns={[
            {
              title: "Services",
              links: [
                {
                  text: "Residential cleaning",
                  href: "#services"
                },
                {
                  text: "Commercial cleaning",
                  href: "#services"
                },
                {
                  text: "Specialised cleaning",
                  href: "#services"
                },
                {
                  text: "DIP Ultra Cleaner",
                  href: "#product-shop-chip-tray"
                }
              ]
            },
            {
              title: "Explore",
              links: [
                {
                  text: "Home",
                  href: "#home"
                },
                {
                  text: "About",
                  href: "#about"
                },
                {
                  text: "Our Work",
                  href: "#gallery-tilt-cards"
                },
                {
                  text: "FAQ",
                  href: "#faq-tray-accordion-1"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Get a Quote",
                  href: "#contact-visit-photo-tray"
                },
                {
                  text: "Contact",
                  href: "#contact-visit-photo-tray"
                },
                {
                  text: "Instagram @Hygiene_Force",
                  href: "#"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "0782 999 063",
                  href: "tel:0782999063"
                },
                {
                  text: "hygieneForce@gmail.com",
                  href: "mailto:hygieneForce@gmail.com"
                },
                {
                  text: "1 Luck Street, Harare",
                  href: "#contact-visit-photo-tray"
                }
              ]
            }
          ]}
          copyright="© 2026 Hygiene Force. All rights reserved."
          topText="Back to top"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NQcOaDk8NpkhCbsZnZ2orS19Lh/uploaded-1798722601759-3inv4qv9.jpg"
        />
      </footer>
    </div>
  );
}
