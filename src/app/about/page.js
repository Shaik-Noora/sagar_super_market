"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Target, Eye, ShieldCheck, HeartHandshake, History, Award } from "lucide-react";
import Header from "@/components/Header";
import WhyChooseUs from "@/components/WhyChooseUs";
import Footer from "@/components/Footer";

const values = [
  {
    icon: ShieldCheck,
    title: "Absolute Integrity",
    desc: "Clean billing, transparent pricing tiers, and strict adherence to GST compliance standards."
  },
  {
    icon: HeartHandshake,
    title: "Client-First Focus",
    desc: "Tailoring package sizes, loading schedules, and billing speeds around retail business priorities."
  },
  {
    icon: History,
    title: "Continuous Consistency",
    desc: "Ensuring high-demand stock is always available in bulk. We are a supply partner you can count on."
  }
];

const timeline = [
  {
    year: "2016",
    title: "Founding in Adilabad",
    desc: "Opened our first branch in Adilabad Town, introducing the cash-and-carry wholesale model to local Kirana operators."
  },
  {
    year: "2019",
    title: "Warehouse Expansion",
    desc: "Moved main logistics to a massive bypass facility on NH-44, introducing heavy vehicle parking bays and loading auto terminals."
  },
  {
    year: "2022",
    title: "Branch Network Growth",
    desc: "Inaugurated additional branches in Mavala and Town Gandhi Chowk to bring wholesale pricing closer to regional outlets."
  },
  {
    year: "2025",
    title: "Digital Procurement Launch",
    desc: "Introduced dedicated WhatsApp ordering pipelines and institutional account managers for large hotels and hostels."
  }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-sagar-white text-sagar-blue">
      <Header />

      <main className="flex-1 pt-24">
        {/* About Hero Section */}
        <section className="bg-sagar-yellow text-sagar-blue py-20 px-6 relative overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            <div className="lg:col-span-7 flex flex-col gap-6 text-left">
              <span className="text-xs font-black uppercase tracking-wider bg-sagar-blue/10 px-4 py-1.5 rounded-full w-fit">
                ABOUT SAGAR CASH & CARRY
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-none">
                Empowering Regional <br />
                <span className="text-sagar-white bg-sagar-blue px-2 py-0.5 rounded-lg border border-sagar-blue/20 inline-block mt-2">
                  B2B Businesses
                </span>
              </h1>
              <p className="text-lg md:text-xl font-medium leading-relaxed max-w-2xl text-sagar-blue/90">
                Sagar Cash & Carry is more than a supermarket chain. We are the procurement backbones for hundreds of Kiranas, supermarkets, hotels, hostellers, and retail operators in Adilabad.
              </p>
            </div>
            <div className="lg:col-span-5 relative w-full aspect-[4/3] rounded-3xl overflow-hidden border-4 border-sagar-white shadow-2xl">
              <Image
                src="/images/warehouse.png"
                alt="Sagar Cash and Carry wholesale aisles"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Company Story & Vision */}
        <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl font-extrabold uppercase tracking-tight">
              Our Story & Heritage
            </h2>
            <div className="w-20 h-1.5 bg-sagar-yellow rounded-full" />
            <p className="text-sm font-semibold leading-relaxed text-sagar-blue/80">
              Established in 2016, Sagar Cash & Carry set out to simplify the supply chain for small-scale business owners in Adilabad. Before our presence, retail operators had to source from multiple distributors, incurring high transit costs and variable margins.
            </p>
            <p className="text-sm font-semibold leading-relaxed text-sagar-blue/80">
              By consolidating bulk sourcing under a single cash-and-carry model, we allowed Kirana shops to purchase exactly what they needed, when they needed it, at direct manufacturer pricing rates.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-sagar-blue text-sagar-white p-8 rounded-3xl border-2 border-sagar-yellow flex flex-col gap-4 shadow-md">
              <div className="w-12 h-12 bg-sagar-yellow text-sagar-blue rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold uppercase tracking-tight text-sagar-yellow">
                Our Mission
              </h3>
              <p className="text-xs font-bold leading-relaxed text-sagar-white/80">
                To build the most reliable and affordable B2B supply ecosystem, helping enterprise customers scale profits through bulk pricing discounts.
              </p>
            </div>

            <div className="bg-sagar-white text-sagar-blue p-8 rounded-3xl border-2 border-sagar-blue/15 flex flex-col gap-4 shadow-md">
              <div className="w-12 h-12 bg-sagar-blue text-sagar-yellow rounded-xl flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold uppercase tracking-tight text-sagar-blue">
                Our Vision
              </h3>
              <p className="text-xs font-bold leading-relaxed text-sagar-blue/80">
                To expand our footprint across northern Telangana, setting the gold standard in cash-and-carry convenience and digital invoice transparency.
              </p>
            </div>
          </div>
        </section>

        {/* Why Choose Us features grid */}
        <WhyChooseUs />

        {/* Core Business Values */}
        <section className="bg-sagar-yellow/10 py-24 px-6 border-y border-sagar-blue/5">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-3">
              <h2 className="text-3xl font-extrabold uppercase tracking-tight">
                Our Core Business Values
              </h2>
              <div className="w-20 h-1.5 bg-sagar-yellow rounded-full" />
              <p className="text-sm font-semibold text-sagar-blue/80">
                Every policy we make is guided by three fundamental business pillars.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <div key={idx} className="bg-sagar-white border-2 border-sagar-blue/10 p-8 rounded-[16px] shadow-sm flex flex-col gap-4">
                    <div className="w-12 h-12 bg-sagar-blue rounded-xl flex items-center justify-center text-sagar-yellow mb-2">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-extrabold uppercase tracking-tight">
                      {val.title}
                    </h3>
                    <p className="text-xs font-semibold leading-relaxed text-sagar-blue/70">
                      {val.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Milestone Journey (Vertical Timeline) */}
        <section className="py-24 px-6 max-w-4xl mx-auto">
          <div className="text-center mb-20 flex flex-col items-center gap-3">
            <h2 className="text-3xl font-extrabold uppercase tracking-tight">
              Our Milestone Journey
            </h2>
            <div className="w-20 h-1.5 bg-sagar-yellow rounded-full" />
          </div>

          <div className="relative border-l-4 border-sagar-yellow pl-8 ml-4 sm:ml-8 flex flex-col gap-16">
            {timeline.map((item, idx) => (
              <div key={idx} className="relative group">
                {/* Timeline Dot */}
                <div className="absolute -left-[42px] top-1.5 w-6 h-6 bg-sagar-blue rounded-full border-4 border-sagar-yellow transition-transform duration-300 group-hover:scale-120" />
                <div className="flex flex-col gap-2">
                  <span className="text-lg font-black text-sagar-yellow bg-sagar-blue px-3 py-1 rounded-lg w-fit leading-none">
                    {item.year}
                  </span>
                  <h3 className="text-xl font-extrabold uppercase tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold leading-relaxed text-sagar-blue/70 max-w-2xl">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="bg-sagar-white py-24 px-6 border-t border-sagar-blue/5">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-3">
              <h2 className="text-3xl font-extrabold uppercase tracking-tight">
                Supermarket Gallery
              </h2>
              <div className="w-20 h-1.5 bg-sagar-yellow rounded-full" />
              <p className="text-sm font-semibold text-sagar-blue/80">
                A visual showcase of our massive stock, cargo aisles, and branches in Adilabad.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "/images/warehouse.png",
                "/images/about_store.png",
                "/images/about_products.png",
                "/images/storefront.png",
                "/images/warehouse.png",
                "/images/about_products.png"
              ].map((img, idx) => (
                <div key={idx} className="relative aspect-[4/3] rounded-3xl overflow-hidden border-2 border-sagar-blue/10 shadow-sm group cursor-pointer hover:border-sagar-yellow hover:shadow-md transition-all duration-300">
                  <Image
                    src={img}
                    alt={`Sagar Cash and Carry view ${idx + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-sagar-blue/10 group-hover:bg-transparent transition-colors duration-300" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dynamic CTA */}
        <section className="bg-sagar-blue text-sagar-white py-16 px-6 text-center border-t-4 border-sagar-yellow">
          <div className="max-w-2xl mx-auto flex flex-col items-center gap-6">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
              Ready to grow your B2B margins?
            </h2>
            <p className="text-sm font-medium text-sagar-white/80 leading-relaxed">
              Join thousands of business owners in Adilabad who buy directly from Sagar Cash & Carry. Send us an inquiry to request customized wholesale pricing slabs today.
            </p>
            <Link
              href="/#enquiry"
              className="inline-flex items-center gap-2 bg-sagar-yellow text-sagar-blue hover:bg-sagar-white hover:text-sagar-blue transition-all duration-300 font-extrabold px-8 py-4 rounded-2xl text-sm shadow-md"
            >
              Get Custom Quote Proposal
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
