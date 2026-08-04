"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutSagar() {
  const keyPoints = [
    "Sourcing directly from top FMCG manufacturers",
    "Tailored billing policies and optional GST filings",
    "Spacious loading zones for commercial load vehicles",
    "Guaranteed product consistency and massive volume stock"
  ];

  return (
    <section id="about" className="bg-sagar-white py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        
        {/* Top Row Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Large Content Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-sagar-white border-2 border-sagar-blue/10 p-8 md:p-12 rounded-[24px] flex flex-col justify-between shadow-sm relative group hover:border-sagar-blue/20 transition-all duration-300"
          >
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <span className="text-sagar-blue font-extrabold text-sm uppercase tracking-widest bg-sagar-yellow/20 px-4 py-1.5 rounded-full w-fit">
                  WHO WE ARE
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-sagar-blue uppercase tracking-tight leading-tight">
                  About Sagar Cash & Carry
                </h2>
              </div>
              <p className="text-base text-sagar-blue/80 font-medium leading-relaxed">
                Sagar Cash & Carry is the leading B2B wholesale supermarket chain in Adilabad, Telangana. 
                Our business model is engineered around a single goal: **helping local retail businesses and institutions grow by reducing their sourcing expenses.**
              </p>
              <p className="text-sm text-sagar-blue/70 font-semibold leading-relaxed">
                Whether you run a local Kirana store, a busy restaurant, a hotel, or manage a regional hostel, we ensure you procure premium daily essentials, groceries, toiletries, and catering necessities under one roof at unmatched wholesale rates.
              </p>

              {/* Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                {keyPoints.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle className="w-5 h-5 text-sagar-yellow shrink-0 mt-0.5" />
                    <span className="text-xs font-extrabold text-sagar-blue">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Learn More Button Linking to /about */}
            <div className="mt-8 pt-6 border-t border-sagar-blue/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-extrabold text-sagar-blue/60 uppercase tracking-wider">
                Est. 2016 — Serving Adilabad District
              </span>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 bg-sagar-blue text-sagar-yellow hover:bg-sagar-yellow hover:text-sagar-blue font-extrabold px-6 py-3 rounded-2xl text-xs transition-all duration-300 shadow-md hover:scale-[1.02]"
              >
                Learn More
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Right Large Image Card ("About Us") */}
          <Link href="/about" className="lg:col-span-5 relative block rounded-[24px] overflow-hidden shadow-md group cursor-pointer border-2 border-sagar-blue/5 min-h-[350px] lg:min-h-auto hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
            {/* Full-width Image */}
            <div className="absolute inset-0 w-full h-full">
              <Image
                src="/images/about_store.png"
                alt="Sagar Cash and Carry warehouse store layout"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
            </div>

            {/* Bottom Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-sagar-blue/90 via-sagar-blue/30 to-transparent pointer-events-none" />

            {/* Top-Right Yellow Arrow Button */}
            <div
              className="absolute top-6 right-6 w-12 h-12 bg-sagar-yellow rounded-full flex items-center justify-center text-sagar-blue group-hover:scale-110 active:scale-95 transition-all duration-300 shadow-lg z-10"
              aria-label="Navigate to about page"
            >
              <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
            </div>

            {/* Bottom Large Title */}
            <div className="absolute bottom-8 left-8 right-8 flex flex-col gap-1">
              <span className="text-sagar-yellow text-xs font-extrabold uppercase tracking-widest leading-none">
                OUR PHILOSOPHY
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-sagar-white uppercase tracking-tight">
                About Us
              </h3>
            </div>
          </Link>

        </div>

        {/* Bottom Row Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: Our Products */}
          <Link href="/products" className="relative block rounded-[24px] overflow-hidden shadow-md group cursor-pointer border-2 border-sagar-blue/5 min-h-[300px] hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
            {/* Full-width Image */}
            <div className="absolute inset-0 w-full h-full">
              <Image
                src="/images/about_products.png"
                alt="Sagar Cash and Carry wholesale product categories"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
            </div>

            {/* Bottom Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-sagar-blue/90 via-sagar-blue/30 to-transparent pointer-events-none" />

            {/* Top-Right Yellow Arrow Button */}
            <div
              className="absolute top-6 right-6 w-12 h-12 bg-sagar-yellow rounded-full flex items-center justify-center text-sagar-blue group-hover:scale-110 active:scale-95 transition-all duration-300 shadow-lg z-10"
              aria-label="Navigate to products catalog"
            >
              <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
            </div>

            {/* Bottom Large Title */}
            <div className="absolute bottom-8 left-8 right-8 flex flex-col gap-1">
              <span className="text-sagar-yellow text-xs font-extrabold uppercase tracking-widest leading-none">
                MASSIVE INVENTORY
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-sagar-white uppercase tracking-tight">
                Our Products
              </h3>
            </div>
          </Link>

          {/* Card 2: Our Branches */}
          <Link href="/branches" className="relative block rounded-[24px] overflow-hidden shadow-md group cursor-pointer border-2 border-sagar-blue/5 min-h-[300px] hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
            {/* Full-width Image */}
            <div className="absolute inset-0 w-full h-full">
              <Image
                src="/images/storefront.png"
                alt="Sagar Cash and Carry branch building storefront"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
            </div>

            {/* Bottom Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-sagar-blue/90 via-sagar-blue/30 to-transparent pointer-events-none" />

            {/* Top-Right Yellow Arrow Button */}
            <div
              className="absolute top-6 right-6 w-12 h-12 bg-sagar-yellow rounded-full flex items-center justify-center text-sagar-blue group-hover:scale-110 active:scale-95 transition-all duration-300 shadow-lg z-10"
              aria-label="Navigate to branches list"
            >
              <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
            </div>

            {/* Bottom Large Title */}
            <div className="absolute bottom-8 left-8 right-8 flex flex-col gap-1">
              <span className="text-sagar-yellow text-xs font-extrabold uppercase tracking-widest leading-none">
                REGIONAL REACH
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-sagar-white uppercase tracking-tight">
                Our Branches
              </h3>
            </div>
          </Link>

        </div>

      </div>
    </section>
  );
}
