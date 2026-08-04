"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  FileText,
  CheckCircle2
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EnquiryForm from "@/components/EnquiryForm";

const categories = [
  {
    id: "groceries",
    name: "Groceries",
    tag: "Groceries",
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
    name: "Rice & Grains",
    tag: "Groceries",
    image: "/images/cat_grains.png",
    description: "Diverse varieties of premium basmati, non-basmati rice, wheat, and healthy millets.",
    items: [
      { name: "HMT Sona Masoori Rice", packs: ["25 kg Bag", "50 kg Bag"] },
      { name: "Premium Basmati Rice (1121 / XXL)", packs: ["10 kg Bag", "20 kg Bag", "25 kg Bag"] },
      { name: "Broken Rice (Kanki)", packs: ["50 kg Bag"] },
      { name: "Whole Wheat (Lokwan / Sharbati)", packs: ["50 kg Bag", "Quintal"] }
    ]
  },
  {
    id: "pulses",
    name: "Pulses",
    tag: "Groceries",
    image: "/images/cat_grains.png",
    description: "High-protein unpolished pulses, lentils, whole grams, and dry beans.",
    items: [
      { name: "Toor Dal (Premium Latur)", packs: ["25 kg Bag", "50 kg Bag"] },
      { name: "Chana Dal (Bengal Gram)", packs: ["25 kg Bag", "50 kg Bag"] },
      { name: "Moong Dal (Yellow / Whole)", packs: ["25 kg Bag"] },
      { name: "Urad Dal (Whole / White)", packs: ["25 kg Bag", "50 kg Bag"] }
    ]
  },
  {
    id: "oils",
    name: "Edible Oils",
    tag: "Groceries",
    image: "/images/cat_oils.png",
    description: "Refined cooking oils, mustard oils, groundnut oils, and premium quality dairy ghee.",
    items: [
      { name: "Refined Sunflower Oil", packs: ["1L Pouch x 12 Box", "15L Tin", "15L Jar"] },
      { name: "Double Filtered Groundnut Oil", packs: ["15L Tin", "15L Jar"] },
      { name: "Pure Cow Ghee", packs: ["500ml x 24 Carton", "1L Tin x 12 Box", "15kg Tin"] }
    ]
  },
  {
    id: "spices",
    name: "Spices",
    tag: "Groceries",
    image: "/images/cat_grocery.png",
    description: "Whole and ground spices, custom blends, turmeric, chili, and aromatic masalas.",
    items: [
      { name: "Premium Chili Powder", packs: ["10 kg Bag", "25 kg Bag"] },
      { name: "Turmeric Powder", packs: ["10 kg Bag", "25 kg Bag"] },
      { name: "Coriander Powder", packs: ["10 kg Bag", "25 kg Bag"] },
      { name: "Whole Cardamom & Cloves", packs: ["1 kg Pack", "5 kg Bag"] }
    ]
  },
  {
    id: "snacks",
    name: "Snacks",
    tag: "FMCG",
    image: "/images/cat_snacks.png",
    description: "Popular consumer snacks, potato chips, sweet biscuits, namkeens, and chocolates.",
    items: [
      { name: "Salted Potato Chips", packs: ["Box of 48 Packs"] },
      { name: "Premium Glucose & Marie Biscuits", packs: ["Carton of 96 Packs"] },
      { name: "Spicy Sev & Mixture Namkeen", packs: ["500g x 24 Pack Box"] }
    ]
  },
  {
    id: "beverages",
    name: "Beverages",
    tag: "FMCG",
    image: "/images/cat_beverages.png",
    description: "Instant coffees, CTC tea leaves, soft drinks, juices, and mineral water packs.",
    items: [
      { name: "Premium Dust Tea Leaves", packs: ["1 kg x 10 Bag Carton", "20 kg Sack"] },
      { name: "Pure Instant Coffee", packs: ["500g Jar x 12 Box"] },
      { name: "Carbonated Soft Drinks", packs: ["250ml Can x 24 Case", "2L Bottle x 9 Case"] }
    ]
  },
  {
    id: "cleaning",
    name: "Cleaning Supplies",
    tag: "HomeCare",
    image: "/images/cat_cleaning.png",
    description: "Industrial and residential floor cleaners, dishwashing soaps, and disinfectants.",
    items: [
      { name: "Disinfectant Floor Cleaner", packs: ["5L Can x 4 Box", "1L Bottle x 12 Box"] },
      { name: "Dishwash Liquid Concentrate", packs: ["5L Can", "500ml Bottle x 24 Case"] },
      { name: "Toilet Bowl Cleaner", packs: ["5L Can x 4 Case", "500ml x 12 Box"] }
    ]
  },
  {
    id: "personal",
    name: "Personal Care",
    tag: "FMCG",
    image: "/images/cat_personal.png",
    description: "Bathing soaps, herbal shampoos, toothpastes, sanitizers, and daily grooming items.",
    items: [
      { name: "Bathing Soaps (Assorted Brands)", packs: ["100g x 72 Pack Carton"] },
      { name: "Antidandruff & Herbal Shampoos", packs: ["5ml Sachet x 1000 Box", "400ml x 12 Box"] },
      { name: "Cavity Protection Toothpaste", packs: ["150g x 48 Pack Carton"] }
    ]
  },
  {
    id: "homecare",
    name: "Home Care",
    tag: "HomeCare",
    image: "/images/about_store.png",
    description: "Aerosol air fresheners, biodegradable garbage bags, tissues, and mosquito protection.",
    items: [
      { name: "Air Freshener Sprays", packs: ["300ml Spray x 24 Carton"] },
      { name: "Biodegradable Garbage Bags", packs: ["Roll of 30 Bags x 50 Case"] },
      { name: "Mosquito Liquid Vaporizer Refills", packs: ["Pack of 48 Units"] }
    ]
  },
  {
    id: "kitchen",
    name: "Kitchen Essentials",
    tag: "HomeCare",
    image: "/images/about_products.png",
    description: "Stainless steel utensils, durable storage containers, wraps, and kitchen tooling.",
    items: [
      { name: "Heavy Gauge Steel Plates", packs: ["Set of 50 Units"] },
      { name: "Airtight Plastic Containers", packs: ["Set of 24 Units"] },
      { name: "Premium Aluminum Foil Rolls", packs: ["72m Roll x 20 Box"] }
    ]
  },
  {
    id: "stationery",
    name: "Stationery",
    tag: "HomeCare",
    image: "/images/about_products.png",
    description: "Office printing papers, bulk notebooks, writing instruments, files, and binders.",
    items: [
      { name: "A4 Photocopy Paper (75 GSM)", packs: ["Ream of 500 Sheets x 5 Box"] },
      { name: "Bulk Long Notebooks (Single Line)", packs: ["Bundle of 48 Books"] },
      { name: "Blue & Black Ballpoint Pens", packs: ["Box of 100 Pens"] }
    ]
  }
];

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [activeCategory, setActiveCategory] = useState(null);

  const filters = [
    { label: "All Products", value: "ALL" },
    { label: "Groceries & Spices", value: "Groceries" },
    { label: "FMCG & Beverages", value: "FMCG" },
    { label: "Home & Stationery", value: "HomeCare" }
  ];

  // Filtering logic
  const filteredCategories = useMemo(() => {
    return categories.filter((cat) => {
      const matchesFilter = activeFilter === "ALL" || cat.tag === activeFilter;
      const matchesSearch =
        cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cat.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cat.items.some((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  const handleEnquiryScroll = (e) => {
    e.preventDefault();
    setActiveCategory(null);
    const element = document.querySelector("#enquiry");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-sagar-white text-sagar-blue">
      <Header />

      <main className="flex-1 pt-24">
        {/* Products Hero Catalog Banner */}
        <section className="bg-sagar-yellow text-sagar-blue py-16 px-6 relative overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col items-center gap-6 text-center relative z-10">
            <span className="text-xs font-black uppercase tracking-wider bg-sagar-blue/10 px-4 py-1.5 rounded-full w-fit">
              B2B WHOLESALE CATALOG
            </span>
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
              Explore Our Massive Stock
            </h1>
            <p className="text-sm font-semibold max-w-xl leading-relaxed text-sagar-blue/80">
              Procure grocery sacks, oils, cleaning supplies, and stationery in bulk. Refine your lookup using the search and category filters below.
            </p>

            {/* Search Input Card */}
            <div className="w-full max-w-md bg-sagar-white border-2 border-sagar-blue rounded-[16px] px-4 py-3 flex items-center gap-3 shadow-md mt-4">
              <Search className="w-5 h-5 text-sagar-blue/50 shrink-0" />
              <input
                type="text"
                placeholder="Search category, grains, flours, oils..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs font-bold text-sagar-blue bg-transparent"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="text-sagar-blue/50 hover:text-sagar-blue">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Tab Filters and Category List Grid */}
        <section className="py-16 px-6 max-w-7xl mx-auto">
          {/* Tab buttons */}
          <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-5 py-3 rounded-2xl text-xs font-extrabold uppercase tracking-wider transition-all duration-300 border-2 ${
                  activeFilter === filter.value
                    ? "bg-sagar-blue text-sagar-yellow border-sagar-blue shadow-md"
                    : "bg-sagar-white text-sagar-blue border-sagar-blue/10 hover:border-sagar-yellow"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          {filteredCategories.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCategories.map((category) => {
                return (
                  <motion.div
                    key={category.id}
                    layout
                    onClick={() => setActiveCategory(category)}
                    whileHover={{ scale: 1.02 }}
                    className="bg-sagar-white border-2 border-sagar-blue/10 p-6 rounded-[16px] flex flex-col items-start gap-4 transition-all duration-300 hover:border-sagar-yellow hover:shadow-lg cursor-pointer group hover-lift"
                  >
                    {/* Category Image instead of Icon */}
                    <div className="w-12 h-12 rounded-full border border-sagar-blue/15 flex items-center justify-center overflow-hidden relative bg-sagar-blue/5 shrink-0 transition-transform duration-300 group-hover:scale-105">
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 mt-2">
                      <h3 className="text-lg font-bold text-sagar-blue uppercase tracking-tight">
                        {category.name}
                      </h3>
                      <p className="text-xs text-sagar-blue/70 font-semibold leading-relaxed">
                        {category.description}
                      </p>
                    </div>
                    <span className="mt-auto text-xs font-extrabold uppercase text-sagar-blue group-hover:text-sagar-yellow transition-colors inline-flex items-center gap-1">
                      View Bulk Packs &rarr;
                    </span>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16 bg-sagar-blue/5 border-2 border-dashed border-sagar-blue/10 rounded-3xl">
              <p className="text-sm font-bold text-sagar-blue/60">
                No wholesale categories match your search filters. Try clearing your queries.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveFilter("ALL");
                }}
                className="mt-4 bg-sagar-blue text-sagar-yellow hover:bg-sagar-yellow hover:text-sagar-blue font-extrabold px-6 py-3 rounded-xl text-xs transition-all duration-300"
              >
                Clear Search
              </button>
            </div>
          )}
        </section>

        {/* Modal Overlay */}
        <AnimatePresence>
          {activeCategory && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveCategory(null)}
                className="fixed inset-0 bg-sagar-blue/60 backdrop-blur-sm"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", duration: 0.4 }}
                className="bg-sagar-white rounded-[16px] border-4 border-sagar-yellow w-full max-w-2xl overflow-hidden shadow-2xl relative z-10 flex flex-col max-h-[85vh]"
              >
                <div className="bg-sagar-blue text-sagar-white p-6 flex justify-between items-center border-b-2 border-sagar-yellow">
                  <div className="flex items-center gap-3">
                    {/* Category Image inside modal header */}
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden relative border border-sagar-white/20">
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

                <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-6 text-sagar-blue">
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
                  <button
                    onClick={handleEnquiryScroll}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-sagar-blue text-sagar-yellow hover:bg-sagar-yellow hover:text-sagar-blue transition-all duration-300 font-bold px-6 py-3 rounded-2xl text-xs shadow-md"
                  >
                    <FileText className="w-4 h-4" />
                    Inquire For Bulk Pricing
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Embedded Wholesale Enquiry form */}
        <EnquiryForm />
      </main>

      <Footer />
    </div>
  );
}
