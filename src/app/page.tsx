import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import BusinessForm from "@/components/BusinessForm";

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-6">
      <Navbar />
      <Hero />
      <Features />
      <BusinessForm />
    </main>
  );
}