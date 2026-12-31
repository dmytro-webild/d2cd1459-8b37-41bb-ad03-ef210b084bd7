import { Outlet, useLocation } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";
import { hasIntroPlayed } from "@/components/kit/introState";
import { SITE } from "@/data/siteContent";

export default function Layout() {
  const { pathname } = useLocation();
  const introDelay = pathname === "/" && !hasIntroPlayed() ? 1.2 : 0;

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="white" data-pattern="haze">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand={SITE.brand}
          navItems={[
            { name: "Home", href: "/" },
            { name: "About", href: "/about" },
            { name: "Services", href: "/services" },
            { name: "Products", href: "/products" },
            { name: "Our Work", href: "/our-work" },
            { name: "Contact", href: "/contact" },
          ]}
          cta={{
            text: "Get a Quote",
            href: "/contact",
          }}
          introDelay={introDelay}
          logoSrc={SITE.logoSrc}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="white" data-pattern="haze">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand={SITE.brand}
          wordmark={SITE.brand}
          columns={[
            {
              title: "Services",
              links: [
                { text: "Residential cleaning", href: "/services" },
                { text: "Commercial cleaning", href: "/services" },
                { text: "Specialised cleaning", href: "/services" },
                { text: "DIP Ultra Cleaner", href: "/products" },
              ],
            },
            {
              title: "Explore",
              links: [
                { text: "Home", href: "/" },
                { text: "About", href: "/about" },
                { text: "Our Work", href: "/our-work" },
                { text: "FAQ", href: "/contact#faq" },
              ],
            },
            {
              title: "Connect",
              links: [
                { text: "Get a Quote", href: "/contact" },
                { text: "Contact", href: "/contact" },
                { text: "Instagram @Hygiene_Force", href: "#" },
              ],
            },
            {
              title: "Contact",
              links: [
                { text: SITE.phone, href: SITE.phoneHref },
                { text: SITE.email, href: SITE.emailHref },
                { text: SITE.address, href: "/contact" },
              ],
            },
          ]}
          copyright="© 2026 Hygiene Force. All rights reserved."
          topText="Back to top"
          logoSrc={SITE.logoSrc}
        />
      </footer>
    </div>
  );
}
