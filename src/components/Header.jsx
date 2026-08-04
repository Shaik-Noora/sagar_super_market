"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, MapPin, Phone, MessageSquare, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/", isSubpage: true },
    { name: "About Us", href: "/about", isSubpage: true },
    { name: "Products", href: "/products", isSubpage: true },
    { name: "Wholesale Offers", href: "/#offers", anchor: "#offers" },
    { name: "Branches", href: "/branches", isSubpage: true },
    { name: "Careers", href: "/careers", isSubpage: true },
    { name: "Contact Us", href: "/#contact", anchor: "#contact" },
  ];

  const handleNavClick = (e, link) => {
    setIsMobileMenuOpen(false);

    if (!link.isSubpage && pathname === "/") {
      e.preventDefault();
      const element = document.querySelector(link.anchor);
      if (element) {
        const offset = 120; // accounting for utility bar + sticky header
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

  const handleQuoteClick = (e) => {
    setIsMobileMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      const element = document.querySelector("#enquiry");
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
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      
      {/* 1. Dark Blue Top Utility Bar */}
      <div className="bg-sagar-blue text-sagar-white text-[11px] font-bold py-2.5 px-6 border-b border-sagar-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-sagar-yellow">
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Wholesale Prices | Best Quality | Massive Stock</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/branches" className="flex items-center gap-1.5 hover:text-sagar-yellow transition-colors">
              <MapPin className="w-3.5 h-3.5" />
              <span>Store Locator</span>
            </Link>
            <a href="tel:+919876543210" className="flex items-center gap-1.5 hover:text-sagar-yellow transition-colors">
              <Phone className="w-3.5 h-3.5" />
              <span>+91 98765 43210</span>
            </a>
            <a href="https://wa.me/919876543210" target="_blank" className="flex items-center gap-1.5 text-[#25D366] hover:text-sagar-yellow transition-colors">
              <MessageSquare className="w-3.5 h-3.5 fill-[#25D366]/10" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Sticky Header */}
      <header
        className={`transition-all duration-350 ${
          isScrolled
            ? "bg-sagar-white/95 backdrop-blur-md py-3 shadow-[0_4px_30px_rgba(52,61,151,0.08)] border-b border-sagar-blue/10"
            : "bg-sagar-white py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 bg-sagar-blue rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shadow-md">
              <ShoppingCart className="w-6 h-6 text-sagar-yellow stroke-[2]" />
            </div>
            <div className="flex flex-col">
              <span className="text-sagar-blue font-black text-xl leading-none tracking-tight">
                SAGAR
              </span>
              <span className="text-sagar-blue font-bold text-xs leading-none tracking-wider mt-1">
                CASH & CARRY
              </span>
              <span className="text-sagar-yellow font-extrabold text-[9px] leading-none tracking-widest mt-1 uppercase">
                Dasnapur | Bhuktapur
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = 
                (link.href === "/" && pathname === "/") || 
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`font-extrabold text-sm uppercase tracking-wider relative py-1 transition-colors duration-200 ${
                    isActive 
                      ? "text-sagar-yellow after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-sagar-yellow" 
                      : "text-sagar-blue hover:text-sagar-yellow"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action Button */}
          <div className="hidden lg:block">
            <Link
              href="/#enquiry"
              onClick={handleQuoteClick}
              className="inline-flex items-center gap-2 bg-sagar-yellow text-sagar-blue hover:bg-sagar-blue hover:text-sagar-yellow border-2 border-sagar-yellow transition-all duration-300 font-black px-6 py-3 rounded-2xl text-xs shadow-md uppercase tracking-wider hover:scale-[1.02]"
            >
              Get Wholesale Quote
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </Link>
          </div>

          {/* Mobile Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-sagar-blue p-2 hover:bg-sagar-blue/5 rounded-xl transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-sagar-white border-t border-sagar-blue/10"
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    className="text-sagar-blue font-extrabold text-base uppercase tracking-wider hover:text-sagar-yellow py-2 border-b border-sagar-blue/5 transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  href="/#enquiry"
                  onClick={handleQuoteClick}
                  className="mt-2 inline-flex items-center justify-center gap-2 bg-sagar-yellow text-sagar-blue hover:bg-sagar-blue hover:text-sagar-yellow font-extrabold py-3.5 px-6 rounded-2xl text-sm transition-all duration-300 shadow-md uppercase tracking-wider"
                >
                  Get Wholesale Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
