"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, MapPin, Calendar, Clock, X, CheckCircle, FileText } from "lucide-react";

const jobs = [
  {
    id: "wh-staff",
    title: "Warehouse Staff",
    dept: "Logistics & Supply Chain",
    type: "Full-Time",
    experience: "0 - 2 Years",
    salary: "₹15,000 - ₹20,000 / month",
    responsibilities: [
      "Unloading bulk supplier logistics trucks and containers.",
      "Sorting and shelf-arranging groceries, snacks, and FMCG stocks.",
      "Assisting B2B client drivers with loading purchase cargos.",
      "Maintaining cleanliness standards across aisles and storage cells."
    ]
  },
  {
    id: "bill-exec",
    title: "Billing Executive",
    dept: "Retail Cash Operations",
    type: "Full-Time (Rotational Shifts)",
    experience: "1 - 3 Years",
    salary: "₹18,000 - ₹24,000 / month",
    responsibilities: [
      "Operating high-speed POS barcode scanners and POS thermal printers.",
      "Processing client tax registrations and logging corporate GSTIN inputs.",
      "Reconciling drawer cash registers with digital sales logbooks.",
      "Addressing billing queries and return processing for clients."
    ]
  },
  {
    id: "store-mgr",
    title: "Store Manager",
    dept: "Supermarket Administration",
    type: "Full-Time",
    experience: "4+ Years in Retail/B2B",
    salary: "₹35,000 - ₹45,000 / month",
    responsibilities: [
      "Overseeing daily inventory tracking and branch staff scheduling.",
      "Handling regional supplier agreements and custom pricing configurations.",
      "Auditing daily cash reconciliations, GST submissions, and drawer balances.",
      "Resolving high-level B2B customer issues and institutional complaints."
    ]
  },
  {
    id: "deliv-staff",
    title: "Delivery Staff",
    dept: "Regional Logistics",
    type: "Full-Time / Contractual",
    experience: "Valid commercial driving license required",
    salary: "₹16,000 - ₹22,000 / month",
    responsibilities: [
      "Operating store loading tempos to ship scheduled B2B cargo orders.",
      "Verifying cargo packing bills before initiating transit routes.",
      "Unloading packages at client warehouses, supermarkets, or restaurants.",
      "Obtaining signed delivery confirmation vouchers from clients."
    ]
  }
];

export default function Careers() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [applySuccess, setApplySuccess] = useState(false);
  const [isApplying, setIsApplying] = useState(false);
  const [formName, setFormName] = useState("");
  const [formPhone, setFormPhone] = useState("");

  const handleApplySubmit = (e) => {
    e.preventDefault();
    setIsApplying(true);
    setTimeout(() => {
      setIsApplying(false);
      setApplySuccess(true);
      setFormName("");
      setFormPhone("");
    }, 1500);
  };

  return (
    <section id="careers" className="bg-sagar-yellow py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-4">
          <span className="text-sagar-white font-extrabold text-sm uppercase tracking-widest bg-sagar-blue/15 px-4 py-1.5 rounded-full w-fit mx-auto">
            CAREERS AT SAGAR
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-sagar-blue uppercase tracking-tight">
            Current Business Openings
          </h2>
          <div className="w-24 h-1.5 bg-sagar-blue mx-auto rounded-full" />
          <p className="text-base text-sagar-blue font-medium leading-relaxed mt-2">
            Build your career in retail logistics and sales. Join the fastest-growing wholesale supermarket chain in Adilabad.
          </p>
        </div>

        {/* Job Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {jobs.map((job) => (
            <motion.div
              key={job.id}
              whileHover={{ scale: 1.01 }}
              className="bg-sagar-white border border-sagar-blue/5 rounded-[16px] p-8 flex flex-col gap-6 shadow-sm hover:shadow-xl transition-all duration-300 hover-lift cursor-pointer group"
            >
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-sagar-blue/50">
                  {job.dept}
                </span>
                <h3 className="text-xl font-extrabold text-sagar-blue uppercase tracking-tight group-hover:text-sagar-blue transition-colors">
                  {job.title}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-bold text-sagar-blue/70 border-y border-sagar-blue/5 py-4">
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-sagar-yellow shrink-0" />
                  Adilabad, TS
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-sagar-yellow shrink-0" />
                  {job.type}
                </span>
                <span className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-sagar-yellow shrink-0" />
                  Exp: {job.experience}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-sagar-yellow shrink-0" />
                  Immediate Join
                </span>
              </div>

              <div className="flex items-center justify-between mt-2">
                <span className="text-xs font-extrabold text-sagar-blue bg-sagar-yellow/20 px-3 py-1.5 rounded-lg">
                  {job.salary}
                </span>
                <button
                  onClick={() => {
                    setSelectedJob(job);
                    setApplySuccess(false);
                  }}
                  className="bg-sagar-blue text-sagar-yellow hover:bg-sagar-yellow hover:text-sagar-blue transition-all duration-300 font-extrabold py-3 px-6 rounded-2xl text-xs shadow-md"
                >
                  View Details & Apply
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal Overlay */}
        <AnimatePresence>
          {selectedJob && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedJob(null)}
                className="fixed inset-0 bg-sagar-blue/60 backdrop-blur-sm"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", duration: 0.4 }}
                className="bg-sagar-white rounded-[16px] border-4 border-sagar-blue w-full max-w-2xl overflow-hidden shadow-2xl relative z-10 flex flex-col max-h-[85vh] text-sagar-blue"
              >
                {/* Header */}
                <div className="bg-sagar-blue text-sagar-white p-6 flex justify-between items-center border-b-2 border-sagar-yellow">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-sagar-yellow rounded-xl flex items-center justify-center text-sagar-blue">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <h3 className="text-lg font-extrabold uppercase tracking-tight leading-none text-sagar-yellow">
                        {selectedJob.title} Details
                      </h3>
                      <span className="text-xs text-sagar-white/80 mt-1 font-medium">
                        {selectedJob.dept}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedJob(null)}
                    className="p-2 rounded-xl text-sagar-white/80 hover:text-sagar-yellow hover:bg-sagar-white/10 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-6">
                  {!applySuccess ? (
                    <>
                      {/* Job Info */}
                      <div className="flex flex-col gap-4">
                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-sagar-blue/60 border-b border-sagar-blue/10 pb-2">
                          Key Responsibilities
                        </h4>
                        <ul className="flex flex-col gap-3">
                          {selectedJob.responsibilities.map((resp, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <span className="w-2 h-2 rounded-full bg-sagar-yellow mt-2 shrink-0" />
                              <span className="text-sm font-semibold leading-relaxed">{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Application Form */}
                      <form onSubmit={handleApplySubmit} className="flex flex-col gap-4 border-t border-sagar-blue/10 pt-6">
                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-sagar-blue/60 mb-2">
                          Quick Application Form
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1">
                            <label className="text-[10px] font-extrabold uppercase tracking-wide">Your Full Name *</label>
                            <input
                              type="text"
                              required
                              value={formName}
                              onChange={(e) => setFormName(e.target.value)}
                              placeholder="e.g. A. Ramesh"
                              className="bg-sagar-blue/5 border-2 border-sagar-blue/10 rounded-xl px-4 py-3 text-xs font-semibold focus:border-sagar-yellow"
                            />
                          </div>
                          <div className="flex flex-col gap-1">
                            <label className="text-[10px] font-extrabold uppercase tracking-wide">Phone Number *</label>
                            <input
                              type="tel"
                              required
                              value={formPhone}
                              onChange={(e) => setFormPhone(e.target.value)}
                              placeholder="e.g. 9848098765"
                              className="bg-sagar-blue/5 border-2 border-sagar-blue/10 rounded-xl px-4 py-3 text-xs font-semibold focus:border-sagar-yellow"
                            />
                          </div>
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-extrabold uppercase tracking-wide">Cover Note / Brief Intro (Optional)</label>
                          <textarea
                            rows={3}
                            placeholder="Tell us about your experience in retail logistics or sales..."
                            className="bg-sagar-blue/5 border-2 border-sagar-blue/10 rounded-xl px-4 py-3 text-xs font-semibold focus:border-sagar-yellow resize-none"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={isApplying}
                          className="w-full bg-sagar-blue text-sagar-yellow hover:bg-sagar-yellow hover:text-sagar-blue font-extrabold py-3.5 px-6 rounded-2xl text-xs transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                        >
                          {isApplying ? "Submitting Application..." : "Submit Quick Application"}
                        </button>
                      </form>
                    </>
                  ) : (
                    <div className="text-center py-8 flex flex-col items-center gap-5">
                      <div className="w-14 h-14 bg-sagar-blue text-sagar-yellow rounded-full flex items-center justify-center shadow-md">
                        <CheckCircle className="w-8 h-8" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <h4 className="text-xl font-extrabold uppercase tracking-tight">Application Sent!</h4>
                        <p className="text-xs font-semibold text-sagar-blue/70 max-w-sm mx-auto leading-relaxed">
                          We have received your details for the <strong>{selectedJob.title}</strong> position. Our recruiting coordinator will contact you if your profile matches our needs.
                        </p>
                      </div>
                      <button
                        onClick={() => setSelectedJob(null)}
                        className="bg-sagar-blue text-sagar-yellow hover:bg-sagar-yellow hover:text-sagar-blue transition-all duration-300 font-extrabold py-3 px-6 rounded-2xl text-xs shadow-md mt-2"
                      >
                        Close Window
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
