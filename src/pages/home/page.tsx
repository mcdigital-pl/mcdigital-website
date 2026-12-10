import SiteLayout from "@/components/feature/SiteLayout";
import useDocumentMeta from "@/hooks/useDocumentMeta";
import HeroSection from "@/pages/home/components/HeroSection";
import ValueSection from "@/pages/home/components/ValueSection";
import ServicesSection from "@/pages/home/components/ServicesSection";
import IndustriesSection from "@/pages/home/components/IndustriesSection";
import FeaturedWorkSection from "@/pages/home/components/FeaturedWorkSection";
import ProcessSection from "@/pages/home/components/ProcessSection";
import BenefitsSection from "@/pages/home/components/BenefitsSection";
import AboutSection from "@/pages/home/components/AboutSection";
import ContactCtaSection from "@/pages/home/components/ContactCtaSection";

export default function Home() {
  useDocumentMeta({
    title: "MCDigital — Strony internetowe dla firm | Niezależne studio digital",
    description:
      "Projektuję i tworzę nowoczesne strony internetowe dla małych i średnich firm. Landing pages, strony firmowe, custom web solutions, SEO i opieka techniczna.",
    path: "/",
  });

  return (
    <SiteLayout>
      <HeroSection />
      <ValueSection />
      <ServicesSection />
      <IndustriesSection />
      <FeaturedWorkSection />
      <ProcessSection />
      <BenefitsSection />
      <AboutSection />
      <ContactCtaSection />
    </SiteLayout>
  );
}