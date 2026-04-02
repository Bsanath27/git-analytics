"use client";

import HeroSection from "@/components/hero-section";

export default function Home() {
  return (
    <main className="flex flex-col">
      <HeroSection />
      
      {/* Placeholder section for smooth scroll target */}
      <section id="architecture" className="min-h-screen bg-gradient-to-b from-black to-gray-900 flex items-center justify-center p-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Architecture Explorer
          </h2>
          <p className="text-gray-400 text-lg">
            Coming soon: Interactive repository architecture visualization
          </p>
        </div>
      </section>
    </main>
  );
}
