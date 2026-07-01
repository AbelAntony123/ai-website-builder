import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import BusinessForm from "@/components/BusinessForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white">
      <Navbar />
      <Hero />
      <Features />
      <BusinessForm />
    </main>
  );
}