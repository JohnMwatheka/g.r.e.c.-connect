/* eslint-disable prettier/prettier */
import { createFileRoute } from "@tanstack/react-router";

import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppButton } from "@/components/home/WhatsAppButton";
import { HeroSection } from "@/components/home/HeroSection";
import { ServiceTimes } from "@/components/home/ServiceTimes";
import { AboutSection } from "@/components/home/AboutSection";
import { PastorSection } from "@/components/home/PastorSection";
import { BeliefsSection } from "@/components/home/BeliefSection";
import { GallerySection } from "@/components/home/GallerySection";
import { ContactSection } from "@/components/home/ContactSection";

const title =
  "G.R.E.C. | Gospel Revival Church in Mlolongo, Nairobi";
const description =
  "Gospel Revival Evangelistic Church welcomes you to The Lord's Fellowship Centre in Mlolongo, Nairobi. Join Sunday worship, youth services, prayer and community.";

const keywords =
  "Gospel Revival Evangelistic Church, G.R.E.C., GREC, The Lord's Fellowship Centre, church in Mlolongo, Nairobi church, Sunday service Nairobi, youth ministry, Christian church Kenya, Bishop Regina K. Mohammed";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: keywords },
      { name: "author", content: "Gospel Revival Evangelistic Church" },
      { name: "robots", content: "index, follow, max-image-preview:large" },

      // Open Graph
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_KE" },
      { property: "og:site_name", content: "Gospel Revival Evangelistic Church" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "https://www.grechq.com/" },
      // Add your real og:image when ready
      // { property: "og:image", content: "https://www.grechq.com/og-image.jpg" },
      // { property: "og:image:width", content: "1200" },
      // { property: "og:image:height", content: "630" },

      // Twitter
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      // { name: "twitter:image", content: "https://www.grechq.com/og-image.jpg" },
    ],
    links: [
      { rel: "canonical", href: "https://www.grechq.com/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["Church", "LocalBusiness", "Organization"],
          name: "Gospel Revival Evangelistic Church",
          alternateName: ["G.R.E.C.", "GREC", "The Lord's Fellowship Centre"],
          description,
          url: "https://www.grechq.com/",
          telephone: ["+254722593817", "+254726521019"],
          email: "hello@grecchurch.org",
          logo: "https://www.grechq.com/grec-logo.png",
          address: {
            "@type": "PostalAddress",
            streetAddress: "The Lord's Fellowship Centre, Mlolongo",
            addressLocality: "Nairobi",
            postalCode: "00507",
            addressCountry: "KE",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: -1.3961477984087725,
            longitude: 36.94322469808482,
          },
          foundingDate: "2000",
          founder: {
            "@type": "Person",
            name: "Bishop Regina K. Mohammed",
            jobTitle: "Senior Pastor",
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: "Sunday",
              opens: "07:30",
              closes: "13:30",
            },
          ],
          sameAs: [
            // Add real social links when available
            // "https://www.facebook.com/grecchurch",
            // "https://www.youtube.com/@grecchurch",
            // "https://www.instagram.com/grecchurch",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main id="home">
        <HeroSection />
        <ServiceTimes />
        <AboutSection />
        <PastorSection />
        <BeliefsSection />
        <GallerySection />
        <ContactSection />
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}