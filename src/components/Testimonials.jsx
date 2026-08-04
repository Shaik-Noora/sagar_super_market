"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Sagar Cash & Carry has the best prices and quality. It helps our store maintain good profit and happy customers.",
    author: "Mahesh Kumar",
    role: "Kirana Store Owner",
    business: "Mahesh Provisions",
    rating: 5,
    avatar: "/images/avatar_mahesh.png"
  },
  {
    quote: "We get everything under one roof. Their service and staff support are excellent.",
    author: "Ravi Sharma",
    role: "Restaurant Owner",
    business: "Sharma Bhojanalaya",
    rating: 5,
    avatar: "/images/avatar_ravi.png"
  },
  {
    quote: "Bulk purchase is easy and quick. Best wholesale partner for our hostel.",
    author: "Suresh Yadav",
    role: "Hostel Warden",
    business: "Government Boys Hostel",
    rating: 5,
    avatar: "/images/avatar_suresh.png"
  }
];

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback((emblaApi) => {
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on("reInit", onSelect);
    emblaApi.on("select", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section className="bg-sagar-white py-24 px-6 relative overflow-hidden border-b border-sagar-blue/5">
      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <span className="text-sagar-blue font-extrabold text-xs uppercase tracking-widest bg-sagar-yellow/20 px-4 py-1.5 rounded-full w-fit mb-3">
            TESTIMONIALS
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-sagar-blue uppercase tracking-tight">
            What Our Customers Say
          </h2>
          <div className="w-20 h-1.5 bg-sagar-yellow mt-4 rounded-full" />
        </div>

        {/* Carousel Slider */}
        <div className="relative">
          <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((test, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0 px-4">
                  <div className="bg-[#F9FAFB] border-2 border-sagar-blue/10 rounded-[20px] p-8 md:p-10 shadow-sm flex flex-col gap-5 relative text-left">
                    <Quote className="absolute top-6 right-8 w-12 h-12 text-sagar-blue/5 pointer-events-none stroke-[1.5]" />
                    
                    {/* Stars */}
                    <div className="flex gap-1">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-sagar-yellow text-sagar-yellow" />
                      ))}
                    </div>

                    <p className="text-sm font-semibold text-sagar-blue/90 leading-relaxed italic">
                      "{test.quote}"
                    </p>

                    {/* Author Avatars */}
                    <div className="flex items-center gap-3.5 border-t border-sagar-blue/5 pt-4 mt-2">
                      <div className="w-10 h-10 rounded-full overflow-hidden border border-sagar-blue shadow-sm shrink-0 relative bg-sagar-blue/5">
                        <Image
                          src={test.avatar}
                          alt={test.author}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-black text-sm text-sagar-blue uppercase tracking-wider">
                          {test.author}
                        </span>
                        <span className="text-[10px] font-black text-sagar-blue/50 uppercase tracking-widest">
                          {test.role} — {test.business}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nav Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={scrollPrev}
              className="w-10 h-10 rounded-xl bg-sagar-blue text-sagar-yellow hover:bg-sagar-yellow hover:text-sagar-blue flex items-center justify-center transition-all duration-300 shadow-md cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
            </button>
            
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => emblaApi && emblaApi.scrollTo(idx)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 border border-sagar-blue/15 ${
                    selectedIndex === idx ? "bg-sagar-blue scale-110" : "bg-sagar-blue/15"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={scrollNext}
              className="w-10 h-10 rounded-xl bg-sagar-blue text-sagar-yellow hover:bg-sagar-yellow hover:text-sagar-blue flex items-center justify-center transition-all duration-300 shadow-md cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
