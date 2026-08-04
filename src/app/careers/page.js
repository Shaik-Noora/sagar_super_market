"use client";

import Header from "@/components/Header";
import Careers from "@/components/Careers";
import Footer from "@/components/Footer";

export default function CareersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-sagar-white text-sagar-blue">
      <Header />

      <main className="flex-1 pt-24">
        {/* Careers Hero Introduction */}
        <section className="bg-sagar-yellow text-sagar-blue py-16 px-6 relative overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col items-center gap-6 text-center relative z-10">
            <span className="text-xs font-black uppercase tracking-wider bg-sagar-blue/10 px-4 py-1.5 rounded-full w-fit">
              JOIN OUR TEAM
            </span>
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
              Work With Sagar Cash & Carry
            </h1>
            <p className="text-sm font-semibold max-w-xl leading-relaxed text-sagar-blue/80">
              Grow your career in B2B retail, inventory management, and regional logistics. Check out our open positions below.
            </p>
          </div>
        </section>

        {/* Dynamic openings listing and application modals */}
        <Careers />
      </main>

      <Footer />
    </div>
  );
}
