"use client";

import Image from "next/image";
import { ArrowRight, MapPin, BadgePercent, ShieldCheck, Boxes, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      const offset = 120;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative bg-sagar-blue text-sagar-white pt-36 pb-20 md:pt-48 md:pb-28 overflow-hidden min-h-[90vh] flex items-center"
    >
      {/* 1. Full-bleed background worker image with left dark blue gradient overlay */}
      <div className="absolute inset-0 z-0">
        {/* Mobile/Tablet image layout */}
        <div className="lg:hidden absolute inset-0">
          <Image
            src="/images/hero_worker_updated.png"
            alt="Sagar Cash and Carry Wholesale Warehouse"
            fill
            priority
            className="object-cover object-right"
          />
          {/* Overlay to ensure text readability on mobile */}
          <div className="absolute inset-0 bg-sagar-blue/75" />
        </div>

        {/* Desktop image layout (Only visible on lg screens) */}
        <div className="hidden lg:block absolute inset-0">
          {/* Left Solid Blue Area */}
          <div className="absolute inset-y-0 left-0 w-[45%] bg-sagar-blue z-10" />
          
          {/* Transition Gradient */}
          <div className="absolute inset-y-0 left-[45%] w-[15%] bg-gradient-to-r from-sagar-blue to-transparent z-10" />

          {/* Bright Crisp Image on Right */}
          <div className="absolute inset-y-0 right-0 w-[55%]">
            <Image
              src="/images/hero_worker_updated.png"
              alt="Sagar Cash and Carry Wholesale Warehouse"
              fill
              priority
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-20 w-full">
        {/* Left Content Area */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] uppercase"
          >
            Your Trusted <br />
            <span className="text-sagar-yellow">Wholesale Partner</span> <br />
            For Every Business
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-base md:text-lg font-semibold max-w-xl leading-relaxed text-sagar-white/90"
          >
            Looking for the best wholesale prices without compromising on quality? Sagar Cash & Carry is your one-stop wholesale destination.
          </motion.p>

          {/* Stretched horizontally grouped benefits list */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-b border-sagar-white/10 py-5 my-2 max-w-2xl"
          >
            <div className="flex items-center gap-2.5">
              <BadgePercent className="w-5 h-5 text-sagar-yellow shrink-0" />
              <span className="text-xs font-black uppercase tracking-wider">Lowest Prices Guaranteed</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-sagar-yellow shrink-0" />
              <span className="text-xs font-black uppercase tracking-wider">Premium Quality Products</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Boxes className="w-5 h-5 text-sagar-yellow shrink-0" />
              <span className="text-xs font-black uppercase tracking-wider">Massive Stock Availability</span>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 mt-2"
          >
            <a
              href="#products"
              onClick={(e) => handleScrollTo(e, "#products")}
              className="inline-flex items-center justify-center gap-2 bg-sagar-yellow text-sagar-blue hover:bg-sagar-white hover:text-sagar-blue font-black px-8 py-4 rounded-2xl text-xs uppercase tracking-wider transition-all duration-300 shadow-md hover:scale-[1.02]"
            >
              Explore Products
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </a>
            <a
              href="#branches"
              onClick={(e) => handleScrollTo(e, "#branches")}
              className="inline-flex items-center justify-center gap-2 bg-sagar-white text-sagar-blue hover:bg-sagar-yellow hover:text-sagar-blue font-black px-8 py-4 rounded-2xl text-xs uppercase tracking-wider transition-all duration-300 shadow-sm hover:scale-[1.02] border border-sagar-white/10"
            >
              Visit Our Store
              <MapPin className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* Right floating Seal Badge Container */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-end items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-sagar-blue border-4 border-sagar-yellow text-sagar-white p-7 rounded-[24px] shadow-2xl max-w-[260px] flex flex-col items-center gap-1 text-center relative overflow-hidden group border-dashed"
          >
            <span className="text-sagar-yellow font-black text-sm tracking-widest uppercase">
              BEST QUALITY
            </span>
            <span className="text-sagar-white font-extrabold text-base tracking-wider uppercase leading-none border-t border-b border-sagar-white/20 py-2 my-2 w-full">
              LOWEST
            </span>
            <span className="text-sagar-yellow font-black text-sm tracking-widest uppercase">
              WHOLESALE PRICES
            </span>
            <div className="flex gap-1.5 mt-2.5">
              <Star className="w-4 h-4 fill-sagar-yellow text-sagar-yellow" />
              <Star className="w-4 h-4 fill-sagar-yellow text-sagar-yellow" />
              <Star className="w-4 h-4 fill-sagar-yellow text-sagar-yellow" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
