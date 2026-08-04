"use client";

import { motion } from "framer-motion";
import {
  Store,
  ShoppingBag,
  UtensilsCrossed,
  Hotel,
  Home,
  Coffee,
  Building2
} from "lucide-react";

const sectors = [
  { icon: Store, name: "Kirana Stores" },
  { icon: ShoppingBag, name: "Supermarkets" },
  { icon: UtensilsCrossed, name: "Restaurants" },
  { icon: Hotel, name: "Hotels" },
  { icon: Home, name: "Hostels" },
  { icon: Coffee, name: "Cafes & Bakeries" },
  { icon: Building2, name: "Offices & Institutions" }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 }
  }
};

export default function WhoWeServe() {
  return (
    <section className="bg-sagar-white py-24 px-6 relative border-b border-sagar-blue/5">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <span className="text-sagar-blue font-extrabold text-xs uppercase tracking-widest bg-sagar-yellow/20 px-4 py-1.5 rounded-full w-fit mb-3">
            WHO WE SERVE
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-sagar-blue uppercase tracking-tight">
            We supply businesses of all sizes
          </h2>
          <div className="w-20 h-1.5 bg-sagar-yellow mt-4 rounded-full" />
        </div>

        {/* Client Sector Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex overflow-x-auto lg:grid lg:grid-cols-7 gap-6 pb-6 lg:pb-0 snap-x snap-mandatory justify-start lg:justify-center no-scrollbar px-0"
        >
          {sectors.map((sector, index) => {
            const Icon = sector.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="bg-sagar-white border-2 border-sagar-blue/10 p-6 rounded-[16px] flex flex-col items-center justify-center text-center gap-4 hover:border-sagar-yellow hover:shadow-md transition-all duration-300 hover-lift cursor-pointer group shrink-0 w-[140px] sm:w-[160px] lg:w-auto snap-start"
              >
                <div className="w-14 h-14 bg-sagar-blue/5 rounded-2xl flex items-center justify-center text-sagar-blue border border-sagar-blue/10 group-hover:bg-sagar-blue group-hover:text-sagar-yellow transition-all duration-300">
                  <Icon className="w-7 h-7 stroke-[1.5]" />
                </div>
                <h3 className="text-xs font-black text-sagar-blue uppercase tracking-wider leading-snug">
                  {sector.name}
                </h3>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
