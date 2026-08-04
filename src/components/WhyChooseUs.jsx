"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";
import { BadgePercent, ShieldCheck, Boxes, Users, Store, Zap, Heart } from "lucide-react";

// Counter hook inside the component
function Counter({ value, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(value, 10);
    if (start === end) return;

    const totalDuration = 2000;
    const incrementTime = Math.max(Math.floor(totalDuration / end), 15);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / 100);
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-extrabold text-2xl md:text-3xl text-sagar-blue leading-none">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const advantages = [
  { icon: BadgePercent, title: "Lowest Wholesale Prices", desc: "Get unmatched bulk rates and exclusive wholesale margins." },
  { icon: ShieldCheck, title: "Premium Quality Products", desc: "Rigorous quality controls on all inventory ensuring only high-grade stock." },
  { icon: Boxes, title: "Massive Stock Availability", desc: "No out-of-stock hurdles. We maintain massive inventory levels." },
  { icon: Heart, title: "Trusted by Thousands", desc: "Empowering Kiranas, supermarkets, hotels, and cafes in Adilabad." },
  { icon: Store, title: "Multiple Branches", desc: "Conveniently located branches across Adilabad to serve you closer." },
  { icon: Zap, title: "Fast & Easy Billing", desc: "High-speed POS billing desks minimize checkout queues, saving time." }
];

const impactStats = [
  { value: "5000", suffix: "+", label: "Happy Business Customers" },
  { value: "20000", suffix: "+", label: "Products in Stock" },
  { value: "3", suffix: "+", label: "Supermarket Branches" },
  { value: "10", suffix: "+", label: "Years of Trust" }
];

export default function WhyChooseUs() {
  return (
    <section id="about-advantages" className="bg-[#F9FAFB] py-20 px-6 border-b border-sagar-blue/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Card: Why Choose Sagar Cash & Carry */}
        <div className="lg:col-span-7 bg-sagar-white border border-sagar-blue/10 p-8 md:p-10 rounded-[20px] shadow-sm flex flex-col justify-between">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-6 bg-sagar-yellow rounded-full" />
              <h2 className="text-xl font-extrabold text-sagar-blue uppercase tracking-tight">
                Why Choose Sagar Cash & Carry?
              </h2>
            </div>
            
            {/* 6 Features Grid (2x3) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 mt-2">
              {advantages.map((adv, idx) => {
                const Icon = adv.icon;
                return (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-sagar-blue/5 flex items-center justify-center text-sagar-blue shrink-0 border border-sagar-blue/10">
                      <Icon className="w-5 h-5 stroke-[1.5]" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-sm font-black text-sagar-blue uppercase tracking-wider leading-none">
                        {adv.title}
                      </h3>
                      <p className="text-xs text-sagar-blue/60 font-semibold leading-relaxed">
                        {adv.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Card: Our Impact statistics */}
        <div className="lg:col-span-5 bg-sagar-white border border-sagar-blue/10 p-8 md:p-10 rounded-[20px] shadow-sm flex flex-col justify-between">
          <div className="flex flex-col gap-6 w-full">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-6 bg-sagar-yellow rounded-full" />
              <h2 className="text-xl font-extrabold text-sagar-blue uppercase tracking-tight">
                Our Impact
              </h2>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 mt-2">
              {impactStats.map((stat, idx) => (
                <div key={idx} className="bg-sagar-blue/5 border border-sagar-blue/10 p-5 rounded-2xl flex flex-col justify-center items-center text-center gap-1.5">
                  <Counter value={stat.value} suffix={stat.suffix} />
                  <span className="text-[10px] font-black text-sagar-blue uppercase tracking-wider leading-none mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
