import HeroSection from "@/Components/HeroSection";
import SEO from "@/Components/SEO";
import TechnologyEcosystem from "@/Components/TechnologyEcosystem";
import TestimonialsSection from "@/Components/TestimonialsSection";
import {
  ConnectedSystems,
  EngineeringPrinciples,
  FinalCTA,
  HOME_FAQS,
  HomeFAQ,
  HomeServices,
  ImplementationProcess,
} from "@/Components/HomeSections";
import { absoluteUrl, CONTACT } from "@/lib/site";

const title = "Custom Software Development | Optimion";
const description =
  "Optimion designs and builds custom web applications, SaaS products, and client portals. We connect them to your existing systems and automate routine work.";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": absoluteUrl("/#organization"),
  name: "Optimion",
  url: absoluteUrl("/"),
  logo: absoluteUrl("/android-chrome-512x512.png"),
  image: absoluteUrl("/android-chrome-512x512.png"),
  description,
  telephone: CONTACT.phone,
  email: CONTACT.email,
  areaServed: "United States",
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  name: "Optimion",
  url: absoluteUrl("/"),
  publisher: { "@id": absoluteUrl("/#organization") },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQS.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function Home() {
  return (
    <>
      <SEO title={title} description={description} path="/" jsonLd={[organizationSchema, websiteSchema, faqSchema]} />
      <main id="main">
        <HeroSection />
        <HomeServices />
        <ConnectedSystems />
        <TechnologyEcosystem />
        <EngineeringPrinciples />
        <TestimonialsSection />
        <ImplementationProcess />
        <HomeFAQ />
        <FinalCTA />
      </main>
    </>
  );
}
