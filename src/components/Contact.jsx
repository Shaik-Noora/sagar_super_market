"use client";

import { Phone, Mail, Clock, MapPin, MessageSquare, ExternalLink } from "lucide-react";

export default function Contact() {
  const contactDetails = [
    {
      icon: Phone,
      title: "Direct Phone Support",
      value: "+91 98480 12345",
      sub: "General wholesale queries & orders",
      actionLabel: "Call Now",
      actionUrl: "tel:+919848012345"
    },
    {
      icon: MessageSquare,
      title: "WhatsApp Ordering",
      value: "+91 98480 54321",
      sub: "Send stock list photo to order",
      actionLabel: "Chat Now",
      actionUrl: "https://wa.me/919848054321"
    },
    {
      icon: Mail,
      title: "Corporate Email",
      value: "info@sagarcashcarry.com",
      sub: "GST quotes & recurring contracts",
      actionLabel: "Send Email",
      actionUrl: "mailto:info@sagarcashcarry.com"
    },
    {
      icon: Clock,
      title: "Store Working Hours",
      value: "8:00 AM - 9:30 PM",
      sub: "Open 7 Days a week",
      actionLabel: "View Branches",
      actionUrl: "#branches"
    }
  ];

  return (
    <section id="contact" className="bg-sagar-white py-24 px-6 relative border-t border-sagar-blue/5">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-4">
          <span className="text-sagar-blue font-extrabold text-sm uppercase tracking-widest bg-sagar-yellow/20 px-4 py-1.5 rounded-full w-fit mx-auto">
            GET IN TOUCH
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-sagar-blue uppercase tracking-tight">
            Connect With Our Sales Team
          </h2>
          <div className="w-24 h-1.5 bg-sagar-yellow mx-auto rounded-full" />
          <p className="text-base text-sagar-blue/80 font-medium leading-relaxed mt-2">
            Have questions about pricing, stock availability, or delivery trucks? Reach out to our B2B coordinators directly.
          </p>
        </div>

        {/* Content Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Contact Details Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {contactDetails.map((detail, idx) => {
              const Icon = detail.icon;
              return (
                <div
                  key={idx}
                  className="bg-sagar-white border-2 border-sagar-blue/10 p-6 rounded-[16px] flex flex-col gap-4 shadow-sm hover:border-sagar-yellow hover:shadow-lg transition-all duration-300 hover-lift group"
                >
                  <div className="w-10 h-10 bg-sagar-blue rounded-xl flex items-center justify-center text-sagar-yellow shrink-0 group-hover:bg-sagar-yellow group-hover:text-sagar-blue transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-base font-extrabold text-sagar-blue uppercase tracking-tight">
                      {detail.title}
                    </h3>
                    <p className="text-sm font-extrabold text-sagar-blue leading-none select-all truncate">
                      {detail.value}
                    </p>
                    <p className="text-xs text-sagar-blue/60 font-bold leading-normal">
                      {detail.sub}
                    </p>
                  </div>

                  <a
                    href={detail.actionUrl}
                    className="mt-auto text-xs font-extrabold uppercase text-sagar-blue group-hover:text-sagar-yellow transition-colors inline-flex items-center gap-1.5 pt-2 border-t border-sagar-blue/5"
                  >
                    {detail.actionLabel}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              );
            })}
          </div>

          {/* Embedded Google Map */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="w-full h-full min-h-[350px] bg-sagar-blue/5 border-2 border-sagar-blue/10 rounded-[16px] overflow-hidden relative shadow-md">
              <iframe
                title="Sagar Cash and Carry Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60067.8930438318!2d78.50346395568164!3d19.669894451000677!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bee115eb3bd04b5%3A0xe5a374b34190c1f5!2sAdilabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              ></iframe>
            </div>
            <div className="flex items-center gap-2 mt-4 p-4 bg-sagar-blue/5 rounded-xl border border-sagar-blue/10">
              <MapPin className="w-5 h-5 text-sagar-yellow shrink-0" />
              <p className="text-xs font-bold text-sagar-blue leading-normal">
                NH-44 Bypass Road Branch, Opposite Bus Depot, Adilabad, Telangana - 504001.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
