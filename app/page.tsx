import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { CurriculumSection } from "@/components/curriculum-section"
import { FeaturesSection } from "@/components/features-section"
import { ToolsSection } from "@/components/tools-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { PricingSection } from "@/components/pricing-section"
import { FAQSection } from "@/components/faq-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <CurriculumSection />
      <FeaturesSection />
      <ToolsSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  )
}
