"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";

export default function Footer() {
  const handleScrollTo = (e, targetId) => {
    // If we're on the homepage, do smooth scroll
    if (window.location.pathname === "/") {
      const element = document.querySelector(targetId);
      if (element) {
        e.preventDefault();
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
    }
  };

  return (
    <footer className="bg-sagar-blue text-sagar-white border-t-4 border-sagar-yellow">
      
      {/* Upper Footer Links */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Brand Logo & Social */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sagar-white text-sagar-blue rounded-xl flex items-center justify-center shadow-md">
              <ShoppingCart className="w-5.5 h-5.5 stroke-[2]" />
            </div>
            <div className="flex flex-col">
              <span className="text-sagar-white font-black text-lg leading-none tracking-tight">
                SAGAR
              </span>
              <span className="text-sagar-white font-bold text-xs leading-none tracking-wider mt-1">
                CASH & CARRY
              </span>
              <span className="text-sagar-yellow font-extrabold text-[8px] leading-none tracking-widest mt-1 uppercase">
                Dasnapur | Bhuktapur
              </span>
            </div>
          </div>
          <p className="text-xs text-sagar-white/70 font-semibold leading-relaxed max-w-sm">
            Your premium B2B wholesale partner in Adilabad. Empowering local retail businesses with lowest wholesale prices and massive stock availability since 2016.
          </p>
          <div className="flex items-center gap-3.5 mt-2">
            <a
              href="https://facebook.com"
              target="_blank"
              className="w-9 h-9 rounded-xl bg-sagar-white/10 hover:bg-sagar-yellow hover:text-sagar-blue flex items-center justify-center transition-all duration-350"
              aria-label="Facebook link"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              className="w-9 h-9 rounded-xl bg-sagar-white/10 hover:bg-sagar-yellow hover:text-sagar-blue flex items-center justify-center transition-all duration-350"
              aria-label="Instagram link"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              className="w-9 h-9 rounded-xl bg-sagar-white/10 hover:bg-sagar-yellow hover:text-sagar-blue flex items-center justify-center transition-all duration-350"
              aria-label="WhatsApp link"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.729-1.45L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.451 5.436 0 9.86-4.427 9.864-9.866.002-2.635-1.023-5.11-2.884-6.974C16.48 1.9 14.015.875 11.393.875 5.957.875 1.533 5.3 1.529 10.738c-.001 1.73.454 3.42 1.316 4.921L1.875 21.8l6.23-1.634z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Directory 1: Quick Links */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-sagar-yellow border-b border-sagar-white/10 pb-2">
            Quick Links
          </h3>
          <ul className="flex flex-col gap-2.5 text-xs font-bold text-sagar-white/80">
            <li>
              <Link href="/" className="hover:text-sagar-yellow transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-sagar-yellow transition-colors">About Us</Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-sagar-yellow transition-colors">Products</Link>
            </li>
            <li>
              <a href="/#offers" onClick={(e) => handleScrollTo(e, "#offers")} className="hover:text-sagar-yellow transition-colors">Wholesale Offers</a>
            </li>
            <li>
              <Link href="/branches" className="hover:text-sagar-yellow transition-colors">Branches</Link>
            </li>
          </ul>
        </div>

        {/* Directory 2: Customer Service */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-sagar-yellow border-b border-sagar-white/10 pb-2">
            Customer Service
          </h3>
          <ul className="flex flex-col gap-2.5 text-xs font-bold text-sagar-white/80">
            <li>
              <a href="/#contact" onClick={(e) => handleScrollTo(e, "#contact")} className="hover:text-sagar-yellow transition-colors">Contact Us</a>
            </li>
            <li>
              <Link href="/branches" className="hover:text-sagar-yellow transition-colors">Store Locator</Link>
            </li>
            <li>
              <a href="/#enquiry" onClick={(e) => handleScrollTo(e, "#enquiry")} className="hover:text-sagar-yellow transition-colors">Bulk Enquiry</a>
            </li>
            <li>
              <Link href="/about" className="hover:text-sagar-yellow transition-colors">FAQs</Link>
            </li>
          </ul>
        </div>

        {/* Directory 3: Business */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-sagar-yellow border-b border-sagar-white/10 pb-2">
            Business
          </h3>
          <ul className="flex flex-col gap-2.5 text-xs font-bold text-sagar-white/80">
            <li>
              <Link href="/careers" className="hover:text-sagar-yellow transition-colors">Careers</Link>
            </li>
            <li>
              <a href="/#enquiry" onClick={(e) => handleScrollTo(e, "#enquiry")} className="hover:text-sagar-yellow transition-colors">Become a Partner</a>
            </li>
            <li>
              <Link href="/about" className="hover:text-sagar-yellow transition-colors">Terms & Conditions</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-sagar-yellow transition-colors">Privacy Policy</Link>
            </li>
          </ul>
        </div>

        {/* Right Column: Contact Address Info */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-sagar-yellow border-b border-sagar-white/10 pb-2">
            Contact Us
          </h3>
          <ul className="flex flex-col gap-2.5 text-xs font-bold text-sagar-white/85">
            <li className="leading-snug">
              <span className="block text-[10px] font-black uppercase tracking-wide text-sagar-white/50 mb-1">Phone:</span>
              <a href="tel:+919876543210" className="hover:text-sagar-yellow transition-colors">+91 98765 43210</a>
            </li>
            <li className="leading-snug">
              <span className="block text-[10px] font-black uppercase tracking-wide text-sagar-white/50 mb-1">Email:</span>
              <a href="mailto:info@sagarcashcarry.com" className="hover:text-sagar-yellow transition-colors">info@sagarcashcarry.com</a>
            </li>
            <li className="leading-snug">
              <span className="block text-[10px] font-black uppercase tracking-wide text-sagar-white/50 mb-1">Main Address:</span>
              Dasnapur, Adilabad,<br />Telangana - 504002
            </li>
          </ul>
        </div>

      </div>

      {/* Underline Copyright Bar */}
      <div className="bg-sagar-blue/30 border-t border-sagar-white/10 py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <span className="text-[10px] font-black text-sagar-white/50 uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Sagar Cash & Carry. All Rights Reserved.
          </span>
          <span className="text-[10px] font-black text-sagar-yellow uppercase tracking-widest">
            Best Quality. Lowest Wholesale Prices. Massive Stock.
          </span>
        </div>
      </div>

    </footer>
  );
}
