"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Clock, FileText, CheckCircle2, X, ArrowRight } from "lucide-react";

const branches = [
  {
    id: "dasnapur",
    name: "Dasnapur Branch",
    address: "Beside Rajadani Hotel, Dasnapur, Adilabad, Telangana - 543210",
    phone: "+91 98765 43210",
    hours: "8:00 AM - 9:30 PM (7 Days a week)",
    mapUrl: "https://maps.google.com/?q=Sagar+Cash+Carry+Dasnapur+Adilabad",
    manager: "K. Satish Kumar",
    email: "dasnapur@sagarcashcarry.com",
    facilities: [
      "Heavy load truck parking bay",
      "Bulk packing and wrapping help",
      "GST Billing and tax processing desk",
      "Corporate accounts desk",
    ],
  },
  {
    id: "bhuktapur",
    name: "Bhuktapur Branch",
    address: "Main Road, Bhuktapur, Adilabad, Telangana - 432111",
    phone: "+91 98765 43211",
    hours: "8:00 AM - 9:30 PM (7 Days a week)",
    mapUrl: "https://maps.google.com/?q=Sagar+Cash+Carry+Bhuktapur+Adilabad",
    manager: "M. Ramesh Gowd",
    email: "bhuktapur@sagarcashcarry.com",
    facilities: [
      "Tempo and Loading auto loading dock",
      "Corporate discounts counter",
      "Direct phone order collection counter",
    ],
  },
  {
    id: "main-branch",
    name: "Adilabad Main Branch",
    address: "Santosh Nagar Chowk, Adilabad, Telangana - 432112",
    phone: "+91 98765 43212",
    hours: "8:00 AM - 9:30 PM (7 Days a week)",
    mapUrl: "https://maps.google.com/?q=Sagar+Cash+Carry+Santosh+Nagar+Adilabad",
    manager: "J. Srinivas Rao",
    email: "main@sagarcashcarry.com",
    facilities: [
      "Large scale warehouse cargo parking",
      "GST credit assist service desk",
      "Dedicated restaurant procurement counter",
    ],
  }
];

export default function Branches() {
  const [activeBranch, setActiveBranch] = useState(null);

  const handleOpenMap = (url) => {
    window.open(url, "_blank");
  };

  return (
    <section id="branches" className="bg-sagar-white py-24 px-6 relative border-b border-sagar-blue/5">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <span className="text-sagar-blue font-extrabold text-xs uppercase tracking-widest bg-sagar-yellow/20 px-4 py-1.5 rounded-full w-fit mb-3">
            OUR BRANCHES
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-sagar-blue uppercase tracking-tight">
            Our Branches
          </h2>
          <div className="w-20 h-1.5 bg-sagar-yellow mt-4 rounded-full" />
        </div>

        {/* Layout: Branch list on left, Find a branch card on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: 3 Branch Cards */}
          <div className="lg:col-span-8 flex flex-col gap-6 w-full">
            {branches.map((branch) => (
              <motion.div
                key={branch.id}
                whileHover={{ scale: 1.01 }}
                className="bg-sagar-white border-2 border-sagar-blue/10 rounded-[16px] overflow-hidden flex flex-col sm:flex-row hover:border-sagar-yellow transition-all duration-300 shadow-sm cursor-pointer"
              >
                {/* Store image */}
                <div className="relative h-48 sm:h-auto sm:w-48 shrink-0 overflow-hidden group bg-sagar-blue/5">
                  <Image
                    src="/images/storefront.png"
                    alt={branch.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 200px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Details */}
                <div className="p-6 flex flex-col justify-between flex-1 gap-4 text-sagar-blue">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-extrabold uppercase tracking-tight leading-tight">
                      {branch.name}
                    </h3>
                    <p className="text-xs font-bold leading-normal text-sagar-blue/60 flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-sagar-yellow shrink-0 mt-0.5" />
                      <span>{branch.address}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-sagar-blue/5 pt-4">
                    <span className="text-xs font-black flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-sagar-yellow" />
                      {branch.phone}
                    </span>
                    <button
                      onClick={() => setActiveBranch(branch)}
                      className="bg-sagar-blue text-sagar-yellow hover:bg-sagar-yellow hover:text-sagar-blue font-extrabold py-2 px-5 rounded-xl text-xs transition-all duration-300 shadow-md"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Large Find a Branch card */}
          <div className="lg:col-span-4 flex w-full">
            <div className="bg-sagar-blue text-sagar-white border-2 border-sagar-yellow p-8 rounded-[20px] shadow-xl flex flex-col justify-between text-center w-full relative overflow-hidden border-dashed">
              <MapPin className="w-16 h-16 text-sagar-yellow mx-auto opacity-80 stroke-[1.5] mt-4" />
              
              <div className="flex flex-col gap-3 my-8">
                <h3 className="text-2xl font-black uppercase tracking-tight text-sagar-yellow">
                  Find a Branch <br /> Near You
                </h3>
                <p className="text-xs font-bold leading-relaxed text-sagar-white/80 max-w-[240px] mx-auto">
                  We are closer than you think! Visit us to procure massive stocks.
                </p>
              </div>

              <Link
                href="/branches"
                className="w-full inline-flex items-center justify-center gap-2 bg-sagar-yellow text-sagar-blue hover:bg-sagar-white hover:text-sagar-blue transition-all duration-300 font-black px-6 py-4 rounded-2xl text-xs uppercase tracking-wider shadow-md mb-4"
              >
                View All Branches
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
            </div>
          </div>

        </div>

        {/* Modal Overlay */}
        <AnimatePresence>
          {activeBranch && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveBranch(null)}
                className="fixed inset-0 bg-sagar-blue/60 backdrop-blur-sm"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", duration: 0.4 }}
                className="bg-sagar-white rounded-[16px] border-4 border-sagar-yellow w-full max-w-2xl overflow-hidden shadow-2xl relative z-10 flex flex-col max-h-[85vh] text-sagar-blue"
              >
                <div className="bg-sagar-blue text-sagar-white p-6 flex justify-between items-center border-b-2 border-sagar-yellow">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-sagar-yellow rounded-xl flex items-center justify-center text-sagar-blue">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <h3 className="text-lg font-extrabold uppercase tracking-tight leading-none text-sagar-yellow">
                        {activeBranch.name}
                      </h3>
                      <span className="text-xs text-sagar-white/80 mt-1 font-medium">
                        Operations & Contact Directory
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveBranch(null)}
                    className="p-2 rounded-xl text-sagar-white/80 hover:text-sagar-yellow hover:bg-sagar-white/10 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-6">
                  <div className="flex flex-col gap-3.5 bg-sagar-blue/5 p-4 rounded-xl border border-sagar-blue/10">
                    <p className="text-sm leading-relaxed font-semibold">
                      <span className="font-extrabold block text-xs uppercase tracking-wider text-sagar-blue/60 mb-1">Store Address:</span>
                      {activeBranch.address}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-sagar-blue/10">
                      <p className="text-sm font-semibold">
                        <span className="font-extrabold block text-xs uppercase tracking-wider text-sagar-blue/60 mb-1">Branch Manager:</span>
                        {activeBranch.manager}
                      </p>
                      <p className="text-sm font-semibold">
                        <span className="font-extrabold block text-xs uppercase tracking-wider text-sagar-blue/60 mb-1">Direct Email:</span>
                        {activeBranch.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-sagar-blue/60 border-b border-sagar-blue/10 pb-2">
                      Branch Facilities & Services
                    </h4>
                    <div className="flex flex-col gap-3">
                      {activeBranch.facilities.map((fac, idx) => (
                        <div key={idx} className="flex items-center gap-3 p-3 rounded-xl border border-sagar-blue/5 bg-sagar-white">
                          <CheckCircle2 className="w-5 h-5 text-sagar-yellow shrink-0" />
                          <span className="text-sm font-bold">{fac}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-sagar-blue/5 p-6 border-t border-sagar-blue/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-xs font-bold text-sagar-blue/70">
                    * Support line active during standard business hours.
                  </span>
                  <button
                    onClick={() => handleOpenMap(activeBranch.mapUrl)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-sagar-blue text-sagar-yellow hover:bg-sagar-yellow hover:text-sagar-blue transition-all duration-300 font-bold px-6 py-3.5 rounded-2xl text-xs shadow-md"
                  >
                    <FileText className="w-4 h-4" />
                    Open Google Maps directions
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
