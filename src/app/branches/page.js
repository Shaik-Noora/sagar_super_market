"use client";

import Header from "@/components/Header";
import Branches from "@/components/Branches";
import Footer from "@/components/Footer";
import { Clock, Phone, Mail, HelpCircle } from "lucide-react";

export default function BranchesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-sagar-white text-sagar-blue">
      <Header />

      <main className="flex-1 pt-24">
        {/* Branches Hero Banner */}
        <section className="bg-sagar-yellow text-sagar-blue py-16 px-6 relative overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col items-center gap-6 text-center relative z-10">
            <span className="text-xs font-black uppercase tracking-wider bg-sagar-blue/10 px-4 py-1.5 rounded-full w-fit">
              REGIONAL DIRECTORY
            </span>
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
              Our Supermarket Branches
            </h1>
            <p className="text-sm font-semibold max-w-xl leading-relaxed text-sagar-blue/80">
              Procure stock from any of our 4 locations in Adilabad. All stores maintain identical pricing policies and stock levels.
            </p>
          </div>
        </section>

        {/* Directory Grid containing branch details and modal triggers */}
        <Branches />

        {/* Support Card section */}
        <section className="py-16 px-6 bg-sagar-blue/5 border-t border-sagar-blue/5">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center gap-3 p-6 bg-sagar-white rounded-3xl border border-sagar-blue/10">
              <div className="w-10 h-10 bg-sagar-blue/5 rounded-xl flex items-center justify-center text-sagar-blue">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-black uppercase tracking-tight text-sagar-blue">Opening Hours</h3>
              <p className="text-xs font-bold text-sagar-blue/70">8:00 AM - 9:30 PM<br />Open 7 Days a week</p>
            </div>

            <div className="flex flex-col items-center text-center gap-3 p-6 bg-sagar-white rounded-3xl border border-sagar-blue/10">
              <div className="w-10 h-10 bg-sagar-blue/5 rounded-xl flex items-center justify-center text-sagar-blue">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-black uppercase tracking-tight text-sagar-blue">General Inquiries</h3>
              <p className="text-xs font-bold text-sagar-blue/70">+91 98480 12345<br />support@sagarcashcarry.com</p>
            </div>

            <div className="flex flex-col items-center text-center gap-3 p-6 bg-sagar-white rounded-3xl border border-sagar-blue/10">
              <div className="w-10 h-10 bg-sagar-blue/5 rounded-xl flex items-center justify-center text-sagar-blue">
                <HelpCircle className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-black uppercase tracking-tight text-sagar-blue">GST Billing Help</h3>
              <p className="text-xs font-bold text-sagar-blue/70">Bring your GSTIN copy<br />for quick inputs</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
