"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShoppingCart, Gift } from "lucide-react";

export default function WholesaleOffers() {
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
    <section id="offers" className="bg-sagar-yellow py-24 px-6 relative overflow-hidden">
      
      {/* Lantern Hanging Ornaments SVG Definitions for Card 1 */}
      <svg className="hidden">
        <defs>
          <g id="lantern">
            <line x1="10" y1="0" x2="10" y2="15" stroke="#F4C318" strokeWidth="1.5" />
            <rect x="5" y="15" width="10" height="12" rx="2" fill="#7B1D27" stroke="#F4C318" strokeWidth="1" />
            <circle cx="10" cy="21" r="2.5" fill="#F4C318" />
            <line x1="10" y1="27" x2="10" y2="35" stroke="#F4C318" strokeWidth="1.2" />
          </g>
        </defs>
      </svg>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        
        {/* Left Side: Wholesale Offers details */}
        <div className="lg:col-span-4 flex flex-col items-start gap-5 text-left text-sagar-blue">
          <span className="text-xs font-black uppercase tracking-widest bg-sagar-blue/10 px-4 py-1.5 rounded-full w-fit">
            WHOLESALE OFFERS
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight leading-tight">
            More you buy, <br />
            More you save!
          </h2>
          <p className="text-sm font-semibold leading-relaxed text-sagar-blue/80 max-w-sm">
            Unlock additional B2B margin tiers, direct slab discounts, and weekend checkout bonuses.
          </p>
          <a
            href="#enquiry"
            onClick={(e) => handleScrollTo(e, "#enquiry")}
            className="inline-flex items-center gap-2 bg-sagar-blue text-sagar-yellow hover:bg-sagar-white hover:text-sagar-blue transition-all duration-300 font-black px-6 py-3.5 rounded-2xl text-xs uppercase tracking-wider shadow-md hover:scale-[1.02]"
          >
            View All Offers
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </a>
        </div>

        {/* Right Side: 3 Styled Banner Cards */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full">
          
          {/* Card 1: Festival Bonanza (Crimson with Lanterns) */}
          <motion.div
            whileHover={{ y: -6 }}
            className="relative rounded-[24px] overflow-hidden min-h-[240px] flex flex-col justify-between p-6 shadow-2xl bg-gradient-to-b from-[#3E0A0F] to-[#5C1118] border-2 border-sagar-blue text-center group cursor-pointer"
          >
            {/* Hanging Lanterns left & right */}
            <div className="absolute top-0 left-4 z-10 opacity-70">
              <svg width="20" height="40"><use href="#lantern" /></svg>
            </div>
            <div className="absolute top-0 right-4 z-10 opacity-70">
              <svg width="20" height="40"><use href="#lantern" /></svg>
            </div>

            <div className="flex flex-col gap-1.5 mt-8 relative z-20">
              <span className="text-[10px] font-black text-sagar-yellow uppercase tracking-widest leading-none">
                FESTIVAL BONANZA
              </span>
              <span className="text-[11px] font-bold text-sagar-white/60 uppercase tracking-wider block mt-1">
                UP TO
              </span>
              <span className="text-3xl font-black text-sagar-white uppercase tracking-tighter leading-none mt-1">
                15% OFF
              </span>
            </div>

            <div className="flex flex-col items-center gap-3 relative z-20">
              <span className="text-[10px] font-extrabold text-sagar-yellow uppercase tracking-widest">
                ON SELECTED ITEMS
              </span>
              <div className="w-8 h-8 rounded-full border border-sagar-white/20 flex items-center justify-center text-sagar-yellow bg-sagar-white/5 group-hover:bg-[#F4C318] group-hover:text-sagar-blue transition-colors">
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </div>
            </div>
          </motion.div>

          {/* Card 2: Weekend Bulk Deal (Blue with Grocery Cart) */}
          <motion.div
            whileHover={{ y: -6 }}
            className="relative rounded-[24px] overflow-hidden min-h-[240px] flex flex-col justify-between p-6 shadow-2xl bg-gradient-to-b from-[#091530] to-[#122A5E] border-2 border-sagar-blue text-center group cursor-pointer"
          >
            <div className="flex flex-col gap-1.5 mt-8 relative z-20">
              <span className="text-[10px] font-black text-sagar-yellow uppercase tracking-widest leading-none">
                WEEKEND BULK DEAL
              </span>
              <span className="text-[11px] font-bold text-sagar-white/60 uppercase tracking-wider block mt-1">
                FLAT
              </span>
              <span className="text-3xl font-black text-sagar-white uppercase tracking-tighter leading-none mt-1">
                10% OFF
              </span>
            </div>

            <div className="flex flex-col items-center gap-3 relative z-20">
              <span className="text-[10px] font-extrabold text-sagar-yellow uppercase tracking-widest flex items-center gap-1.5 justify-center">
                <ShoppingCart className="w-3.5 h-3.5" />
                ON BULK PURCHASE
              </span>
              <div className="w-8 h-8 rounded-full border border-sagar-white/20 flex items-center justify-center text-sagar-yellow bg-sagar-white/5 group-hover:bg-[#F4C318] group-hover:text-sagar-blue transition-colors">
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </div>
            </div>
          </motion.div>

          {/* Card 3: Monthly Mega Save (Dark Navy with Gift Box) */}
          <motion.div
            whileHover={{ y: -6 }}
            className="relative rounded-[24px] overflow-hidden min-h-[240px] flex flex-col justify-between p-6 shadow-2xl bg-gradient-to-b from-[#060D1A] to-[#0E203B] border-2 border-sagar-blue text-center group cursor-pointer"
          >
            <div className="flex flex-col gap-1.5 mt-8 relative z-20">
              <span className="text-[10px] font-black text-sagar-yellow uppercase tracking-widest leading-none">
                MONTHLY MEGA SAVE
              </span>
              <span className="text-xl md:text-2xl font-black text-sagar-white uppercase tracking-tighter leading-none mt-4">
                BEST PRICES
              </span>
              <span className="text-[11px] font-bold text-sagar-white/60 uppercase tracking-wider block mt-1">
                EVERYDAY
              </span>
            </div>

            <div className="flex flex-col items-center gap-3 relative z-20">
              <span className="text-[10px] font-extrabold text-sagar-yellow uppercase tracking-widest flex items-center gap-1.5 justify-center">
                <Gift className="w-3.5 h-3.5" />
                ON ALL CATEGORIES
              </span>
              <div className="w-8 h-8 rounded-full border border-sagar-white/20 flex items-center justify-center text-sagar-yellow bg-sagar-white/5 group-hover:bg-[#F4C318] group-hover:text-sagar-blue transition-colors">
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
