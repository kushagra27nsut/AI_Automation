import Navbar from "@/components/Navbar";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Trusted from "@/components/Trusted";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import FloatingAssistant from "@/components/FloatingAssistant";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-200">
      <Navbar />
      <Hero />
      <Trusted />
      <Features />
      <Pricing />
      <Testimonials />
      <Footer />
      <FloatingAssistant />
    </main>
  );
}