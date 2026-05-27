import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Collections from "@/components/Collections";
import Heritage from "@/components/Heritage";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingCallButton from "@/components/FloatingCallButton";

export default function Page() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Collections />
      <Heritage />
      <Contact />
      <Footer />
      <FloatingCallButton />
    </main>
  );
}
