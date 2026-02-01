"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Signals from "@/components/Signals";
import Footer from "@/components/Footer";
import Atmosphere from "@/components/Atmosphere";

export default function Home() {
  return (
    <div
      className="relative min-h-screen"
      style={{ background: "var(--nova-bg)" }}
    >
      <Atmosphere />

      <div className="relative z-10">
        <Header />
        <Hero />
        <Signals />
        <Footer />
      </div>
    </div>
  );
}
