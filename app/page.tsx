import { Features } from "@/components/landing/features";
import { Footer } from "@/components/landing/footer";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { RevealSection } from "@/components/landing/reveal-section";

export default function Home() {
  return (
    <main>
      <Hero />
      <RevealSection />
      <HowItWorks />
      <Features />
      <Footer />
    </main>
  );
}
