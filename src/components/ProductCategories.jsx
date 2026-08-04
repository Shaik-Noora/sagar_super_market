"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion as motionFramer, AnimatePresence as AnimatePresenceFramer } from "framer-motion";
import {
  ArrowRight,
  X,
  FileText,
  CheckCircle2,
  ShoppingCart
} from "lucide-react";

const categories = [
  {
    id: "groceries",
    name: "Grocery",
    image: "/images/cat_grocery.png",
    description: "Premium pantry essentials, flours, sugars, salts, and general culinary ingredients.",
    items: [
      { name: "Premium Atta (Wheat Flour)", packs: ["10 kg Bag", "25 kg Bag", "50 kg Bag"] },
      { name: "Refined Sugar (S30 / M30)", packs: ["50 kg Gunny Bag", "Loose Bulk (Quintal)"] },
      { name: "Iodized Table Salt", packs: ["1 kg x 25 Pack Carton"] },
      { name: "Premium Maida & Sooji", packs: ["25 kg Bag", "50 kg Bag"] }
    ]
  },
  {
    id: "grains",
    name: "Pulses & Grains",
    image: "/images/cat_grains.png",
    description: "Diverse varieties of premium basmati, Sona Masoori rice, wheat, pulses, and healthy millets.",
    items: [
      { name: "HMT Sona Masoori Rice", packs: ["25 kg Bag", "50 kg Bag"] },
      { name: "Premium Basmati Rice", packs: ["10 kg Bag", "25 kg Bag"] },
      { name: "Toor Dal (Premium Latur)", packs: ["25 kg Bag", "50 kg Bag"] },
      { name: "Chana Dal (Bengal Gram)", packs: ["25 kg Bag", "50 kg Bag"] }
    ]
  },
  {
    id: "oils",
    name: "Edible Oils",
    image: "/images/cat_oils.png",
    description: "Refined cooking oils, mustard oils, groundnut oils, and premium quality dairy ghee.",
    items: [
      { name: "Refined Sunflower Oil", packs: ["1L Pouch x 12 Box", "15L Tin"] },
      { name: "Double Filtered Groundnut Oil", packs: ["15L Tin", "15L Jar"] },
      { name: "Pure Cow Ghee", packs: ["1L Tin x 12 Box", "15kg Tin"] }
    ]
  },
  {
    id: "beverages",
    name: "Beverages",
    image: "/images/cat_beverages.png",
    description: "Instant coffees, CTC dust tea leaves, soft drinks, juices, and mineral water cases.",
    items: [
      { name: "Premium Dust Tea Leaves", packs: ["1 kg x 10 Bag Carton", "20 kg Sack"] },
      { name: "Pure Instant Coffee", packs: ["500g Jar x 12 Box"] },
      { name: "Carbonated Soft Drinks", packs: ["250ml Can x 24 Case", "2L Bottle x 9 Case"] }
    ]
  },
  {
    id: "snacks",
    name: "Snacks & Food",
    image: "/images/cat_snacks.png",
    description: "Popular consumer snacks, potato chips, sweet biscuits, namkeens, and chocolates.",
    items: [
      { name: "Salted Potato Chips", packs: ["Box of 48 Packs"] },
      { name: "Premium Glucose & Marie Biscuits", packs: ["Carton of 96 Packs"] },
      { name: "Spicy Sev & Mixture Namkeen", packs: ["500g x 24 Pack Box"] }
    ]
  },
  {
    id: "personal",
    name: "Personal Care",
    image: "/images/cat_personal.png",
    description: "Bathing soaps, herbal shampoos, toothpastes, sanitizers, and daily grooming items.",
    items: [
      { name: "Bathing Soaps (Assorted Brands)", packs: ["100g x 72 Pack Carton"] },
      { name: "Antidandruff & Herbal Shampoos", packs: ["5ml Sachet x 1000 Box", "400ml x 12 Box"] },
      { name: "Cavity Protection Toothpaste", packs: ["150g x 48 Pack Carton"] }
    ]
  },
  {
    id: "cleaning",
    name: "Cleaning Supplies",
    image: "/images/cat_cleaning.png",
    description: "Industrial and residential floor cleaners, dishwashing soaps, and disinfectants.",
    items: [
      { name: "Disinfectant Floor Cleaner", packs: ["5L Can x 4 Box", "1L Bottle x 12 Box"] },
      { name: "Dishwash Liquid Concentrate", packs: ["5L Can", "500ml Bottle x 24 Case"] },
      { name: "Toilet Bowl Cleaner", packs: ["5L Can x 4 Case", "500ml x 12 Box"] }
    ]
  }
];

export default function ProductCategories() {
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <section id="products" className="bg-sagar-white py-24 px-6 relative border-b border-sagar-blue/5">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <span className="text-sagar-blue font-extrabold text-xs uppercase tracking-widest bg-sagar-yellow/20 px-4 py-1.5 rounded-full w-fit mb-3">
            OUR DEPARTMENTS
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-sagar-blue uppercase tracking-tight">
            Our Product Categories
          </h2>
          <div className="w-20 h-1.5 bg-sagar-yellow mt-4 rounded-full" />
        </div>

        {/* Categories Grid (8 Cards) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-6 justify-center">
          
          {categories.map((category) => {
            return (
              <motionFramer.div
                key={category.id}
                onClick={() => setActiveCategory(category)}
                whileHover={{ scale: 1.03 }}
                className="bg-sagar-white border-2 border-sagar-blue/10 p-5 rounded-[16px] flex flex-col items-center justify-between text-center min-h-[170px] hover:border-sagar-yellow hover:shadow-md transition-all duration-300 cursor-pointer group hover-lift"
              >
                {/* Circular Product Image crop */}
                <div className="w-18 h-18 rounded-full border border-sagar-blue/15 flex items-center justify-center shadow-inner transition-transform duration-350 group-hover:scale-105 overflow-hidden relative bg-sagar-blue/5">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="72px"
                    className="object-cover"
                  />
                </div>

                <h3 className="text-xs font-black text-sagar-blue uppercase tracking-wider leading-snug mt-4">
                  {category.name}
                </h3>
              </motionFramer.div>
            );
          })}

          {/* Card 8: View All Link */}
          <Link href="/products">
            <motionFramer.div
              whileHover={{ scale: 1.03 }}
              className="bg-sagar-white border-2 border-sagar-blue/10 p-5 rounded-[16px] flex flex-col items-center justify-between text-center min-h-[170px] hover:border-sagar-yellow hover:shadow-md transition-all duration-300 cursor-pointer group hover-lift"
            >
              <div className="w-18 h-18 rounded-full bg-sagar-blue flex items-center justify-center text-sagar-yellow shadow-md border border-sagar-blue">
                <ShoppingCart className="w-8 h-8 stroke-[1.5]" />
              </div>

              <h3 className="text-xs font-black text-sagar-blue uppercase tracking-wider leading-snug mt-4 inline-flex items-center gap-1">
                View All
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </h3>
            </motionFramer.div>
          </Link>

        </div>

        {/* Modal Overlay */}
        <AnimatePresenceFramer>
          {activeCategory && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motionFramer.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveCategory(null)}
                className="fixed inset-0 bg-sagar-blue/60 backdrop-blur-sm"
              />

              <motionFramer.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", duration: 0.4 }}
                className="bg-sagar-white rounded-[16px] border-4 border-sagar-yellow w-full max-w-2xl overflow-hidden shadow-2xl relative z-10 flex flex-col max-h-[85vh] text-sagar-blue"
              >
                <div className="bg-sagar-blue text-sagar-white p-6 flex justify-between items-center border-b-2 border-sagar-yellow">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-sagar-yellow rounded-xl flex items-center justify-center overflow-hidden relative">
                      <Image
                        src={activeCategory.image}
                        alt={activeCategory.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col">
                      <h3 className="text-xl font-bold uppercase tracking-tight leading-none text-sagar-yellow">
                        {activeCategory.name} Catalog
                      </h3>
                      <span className="text-xs text-sagar-white/80 mt-1 font-medium">
                        Standard Bulk Sizing & Wholesale Packaging
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveCategory(null)}
                    className="p-2 rounded-xl text-sagar-white/80 hover:text-sagar-yellow hover:bg-sagar-white/10 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-6">
                  <p className="text-sm font-semibold leading-relaxed bg-sagar-yellow/10 p-4 rounded-xl border border-sagar-yellow/30">
                    {activeCategory.description}
                  </p>

                  <div className="flex flex-col gap-4">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-sagar-blue/60 border-b border-sagar-blue/10 pb-2">
                      Key Inventory Items
                    </h4>

                    <div className="flex flex-col gap-3">
                      {activeCategory.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-xl border border-sagar-blue/5 hover:border-sagar-yellow/40 transition-colors bg-sagar-white"
                        >
                          <span className="font-extrabold text-sm">
                            {item.name}
                          </span>
                          <div className="flex flex-wrap gap-1.5 mt-2 sm:mt-0">
                            {item.packs.map((pack, pIdx) => (
                              <span
                                key={pIdx}
                                className="inline-flex items-center gap-1 bg-sagar-blue/5 border border-sagar-blue/10 text-[11px] font-bold text-sagar-blue px-2.5 py-1 rounded-lg"
                              >
                                <CheckCircle2 className="w-3 h-3 text-sagar-yellow" />
                                {pack}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-sagar-blue/5 p-6 border-t border-sagar-blue/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-xs font-bold text-sagar-blue/70">
                    * Customized sizes can be prepared for recurring contracts.
                  </span>
                  <Link
                    href="/#enquiry"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-sagar-blue text-sagar-yellow hover:bg-sagar-yellow hover:text-sagar-blue transition-all duration-300 font-bold px-6 py-3 rounded-2xl text-xs shadow-md"
                    onClick={() => setActiveCategory(null)}
                  >
                    <FileText className="w-4 h-4" />
                    Inquire For Bulk Pricing
                  </Link>
                </div>
              </motionFramer.div>
            </div>
          )}
        </AnimatePresenceFramer>
      </div>
    </section>
  );
}
