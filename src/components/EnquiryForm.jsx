"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, Loader2, ClipboardList, PenTool } from "lucide-react";

export default function EnquiryForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      businessName: "",
      ownerName: "",
      phone: "",
      businessType: "",
      gstNumber: "",
      preferredBranch: "",
      message: "",
    },
  });

  const onSubmit = (data) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData(data);
      setIsSubmitted(true);
      reset();
    }, 1500);
  };

  const businessTypes = [
    "Kirana Store",
    "Supermarket",
    "Restaurant",
    "Hotel",
    "Hostel",
    "Cafe",
    "Retail Shop",
    "Office",
    "Institution",
    "Other",
  ];

  const branches = [
    "Dasnapur Branch",
    "Bhuktapur Branch",
    "Adilabad Main Branch",
  ];

  return (
    <section id="enquiry" className="bg-sagar-blue text-sagar-white py-24 px-6 relative border-t-4 border-sagar-yellow">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        
        {/* Left Side Content & Clipboard Illustration */}
        <div className="lg:col-span-5 flex flex-col items-start gap-6 text-left">
          <span className="text-sagar-yellow font-extrabold text-xs uppercase tracking-widest bg-sagar-white/10 px-4 py-1.5 rounded-full w-fit border border-sagar-yellow/20">
            B2B WHOLESALE PARTNER
          </span>
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight leading-none text-sagar-white">
            Become Our <br />
            <span className="text-sagar-yellow">Wholesale Partner</span>
          </h2>
          <p className="text-sm font-semibold leading-relaxed text-sagar-white/70 max-w-sm">
            Fill the form and our team will get in touch with you. Unlock unmatched wholesale rates for your B2B sourcing requirements.
          </p>

          {/* Clean CSS-based Clipboard and Checklist Illustration */}
          <div className="relative w-full max-w-[280px] aspect-[1.1] bg-sagar-white/5 border border-sagar-white/10 rounded-[20px] p-6 hidden sm:flex items-center justify-center shadow-inner mt-4 overflow-hidden group">
            {/* Clipboard Frame */}
            <div className="w-32 h-40 bg-sagar-white rounded-xl relative shadow-lg border border-sagar-blue/10 flex flex-col p-3 gap-3">
              {/* Clipboard Clip */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-14 h-6 bg-sagar-yellow rounded-lg flex items-center justify-center text-sagar-blue shadow border border-sagar-blue/5">
                <ClipboardList className="w-3.5 h-3.5" />
              </div>
              
              {/* Lines */}
              <div className="w-full h-2 bg-sagar-blue/10 rounded mt-2" />
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-sagar-yellow rounded-full shrink-0" />
                <div className="w-full h-1.5 bg-sagar-blue/10 rounded" />
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-sagar-yellow rounded-full shrink-0" />
                <div className="w-full h-1.5 bg-sagar-blue/10 rounded" />
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-sagar-yellow rounded-full shrink-0" />
                <div className="w-full h-1.5 bg-sagar-blue/10 rounded" />
              </div>
            </div>

            {/* Pencil Graphic */}
            <div className="absolute bottom-4 right-6 w-10 h-28 bg-sagar-yellow rounded-lg border-2 border-sagar-blue shadow-lg rotate-12 flex flex-col justify-between p-1.5 group-hover:translate-y-[-4px] transition-transform duration-300">
              <div className="w-full h-3 bg-red-400 rounded-sm" /> {/* Eraser */}
              <div className="w-full h-10 bg-sagar-blue/10 rounded-sm" />
              <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-b-[20px] border-b-sagar-blue self-center" /> {/* Lead */}
            </div>
          </div>
        </div>

        {/* Right Side: Form Card Container */}
        <div className="lg:col-span-7 bg-sagar-white text-sagar-blue p-8 md:p-10 rounded-[20px] shadow-2xl border border-sagar-blue/10 w-full relative">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit(onSubmit)}
                className="grid grid-cols-1 sm:grid-cols-3 gap-5"
              >
                {/* Business Name */}
                <div className="flex flex-col gap-1 sm:col-span-3">
                  <label htmlFor="businessName" className="text-[10px] font-black uppercase tracking-wider text-sagar-blue/70">
                    Business Name <span className="text-sagar-yellow font-extrabold">*</span>
                  </label>
                  <input
                    id="businessName"
                    type="text"
                    {...register("businessName", { required: "Business name is required" })}
                    placeholder="e.g. Laxmi Provisions"
                    className={`w-full bg-sagar-blue/5 border-2 rounded-xl px-4 py-3 text-xs font-semibold focus:bg-sagar-white ${
                      errors.businessName ? "border-sagar-yellow" : "border-sagar-blue/10"
                    }`}
                  />
                  {errors.businessName && (
                    <span className="text-[10px] font-black text-sagar-blue bg-sagar-yellow/20 px-2 py-0.5 rounded w-fit">
                      {errors.businessName.message}
                    </span>
                  )}
                </div>

                {/* Owner Name */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="ownerName" className="text-[10px] font-black uppercase tracking-wider text-sagar-blue/70">
                    Your Name <span className="text-sagar-yellow font-extrabold">*</span>
                  </label>
                  <input
                    id="ownerName"
                    type="text"
                    {...register("ownerName", { required: "Contact name is required" })}
                    placeholder="e.g. G. Laxman"
                    className={`w-full bg-sagar-blue/5 border-2 rounded-xl px-4 py-3 text-xs font-semibold focus:bg-sagar-white ${
                      errors.ownerName ? "border-sagar-yellow" : "border-sagar-blue/10"
                    }`}
                  />
                  {errors.ownerName && (
                    <span className="text-[10px] font-black text-sagar-blue bg-sagar-yellow/20 px-2 py-0.5 rounded w-fit">
                      {errors.ownerName.message}
                    </span>
                  )}
                </div>

                {/* Mobile Number */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="phone" className="text-[10px] font-black uppercase tracking-wider text-sagar-blue/70">
                    Mobile Number <span className="text-sagar-yellow font-extrabold">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    {...register("phone", {
                      required: "Phone number is required",
                      pattern: {
                        value: /^[6-9]\d{9}$/,
                        message: "Invalid 10-digit number",
                      },
                    })}
                    placeholder="e.g. 9876543210"
                    className={`w-full bg-sagar-blue/5 border-2 rounded-xl px-4 py-3 text-xs font-semibold focus:bg-sagar-white ${
                      errors.phone ? "border-sagar-yellow" : "border-sagar-blue/10"
                    }`}
                  />
                  {errors.phone && (
                    <span className="text-[10px] font-black text-sagar-blue bg-sagar-yellow/20 px-2 py-0.5 rounded w-fit">
                      {errors.phone.message}
                    </span>
                  )}
                </div>

                {/* Business Type */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="businessType" className="text-[10px] font-black uppercase tracking-wider text-sagar-blue/70">
                    Business Type <span className="text-sagar-yellow font-extrabold">*</span>
                  </label>
                  <select
                    id="businessType"
                    {...register("businessType", { required: "Business type is required" })}
                    className={`w-full bg-sagar-blue/5 border-2 rounded-xl px-4 py-3 text-xs font-semibold focus:bg-sagar-white cursor-pointer ${
                      errors.businessType ? "border-sagar-yellow" : "border-sagar-blue/10"
                    }`}
                  >
                    <option value="" disabled>Select Business Type</option>
                    {businessTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  {errors.businessType && (
                    <span className="text-[10px] font-black text-sagar-blue bg-sagar-yellow/20 px-2 py-0.5 rounded w-fit">
                      {errors.businessType.message}
                    </span>
                  )}
                </div>

                {/* GST Number */}
                <div className="flex flex-col gap-1 sm:col-span-2">
                  <label htmlFor="gstNumber" className="text-[10px] font-black uppercase tracking-wider text-sagar-blue/70 flex items-center gap-1">
                    GST Number <span className="text-[8px] font-bold text-sagar-blue/45">(OPTIONAL)</span>
                  </label>
                  <input
                    id="gstNumber"
                    type="text"
                    {...register("gstNumber", {
                      pattern: {
                        value: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
                        message: "Invalid GSTIN format",
                      },
                    })}
                    placeholder="e.g. 36AAAAA1111A1Z1"
                    className={`w-full bg-sagar-blue/5 border-2 rounded-xl px-4 py-3 text-xs font-semibold focus:bg-sagar-white ${
                      errors.gstNumber ? "border-sagar-yellow" : "border-sagar-blue/10"
                    }`}
                  />
                  {errors.gstNumber && (
                    <span className="text-[10px] font-black text-sagar-blue bg-sagar-yellow/20 px-2 py-0.5 rounded w-fit">
                      {errors.gstNumber.message}
                    </span>
                  )}
                </div>

                {/* Preferred Branch */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="preferredBranch" className="text-[10px] font-black uppercase tracking-wider text-sagar-blue/70">
                    Preferred Branch <span className="text-sagar-yellow font-extrabold">*</span>
                  </label>
                  <select
                    id="preferredBranch"
                    {...register("preferredBranch", { required: "Preferred branch is required" })}
                    className={`w-full bg-sagar-blue/5 border-2 rounded-xl px-4 py-3 text-xs font-semibold focus:bg-sagar-white cursor-pointer ${
                      errors.preferredBranch ? "border-sagar-yellow" : "border-sagar-blue/10"
                    }`}
                  >
                    <option value="" disabled>Select Preferred Branch</option>
                    {branches.map((branch) => (
                      <option key={branch} value={branch}>{branch}</option>
                    ))}
                  </select>
                  {errors.preferredBranch && (
                    <span className="text-[10px] font-black text-sagar-blue bg-sagar-yellow/20 px-2 py-0.5 rounded w-fit">
                      {errors.preferredBranch.message}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1 sm:col-span-3">
                  <label htmlFor="message" className="text-[10px] font-black uppercase tracking-wider text-sagar-blue/70">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    {...register("message", {
                      maxLength: { value: 500, message: "Enquiry must not exceed 500 characters" },
                    })}
                    placeholder="Enter details about your monthly volume requirements, products needed, or delivery logistics..."
                    className="w-full bg-sagar-blue/5 border-2 border-sagar-blue/10 rounded-xl px-4 py-3 text-xs font-semibold focus:bg-sagar-white resize-none"
                  />
                  {errors.message && (
                    <span className="text-[10px] font-black text-sagar-blue bg-sagar-yellow/20 px-2 py-0.5 rounded w-fit">
                      {errors.message.message}
                    </span>
                  )}
                </div>

                {/* Submit Button */}
                <div className="sm:col-span-3 mt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 bg-sagar-yellow text-sagar-blue disabled:bg-sagar-yellow/50 hover:bg-sagar-blue hover:text-sagar-yellow hover:border-sagar-blue border-2 border-sagar-yellow transition-all duration-300 font-extrabold py-3.5 px-6 rounded-2xl text-xs uppercase tracking-wider shadow-md cursor-pointer hover:scale-[1.01]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Processing Quote Request...
                      </>
                    ) : (
                      <>
                        Submit Enquiry
                        <Send className="w-4 h-4 stroke-[2]" />
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-6 flex flex-col items-center gap-5"
              >
                <div className="w-14 h-14 bg-sagar-blue rounded-full flex items-center justify-center text-sagar-yellow shadow-lg border-2 border-sagar-yellow">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-xl font-extrabold text-sagar-blue uppercase tracking-tight leading-none">
                    Enquiry Submitted!
                  </h3>
                  <p className="text-xs font-semibold text-sagar-blue/70 max-w-sm mx-auto leading-relaxed mt-1">
                    Thank you. A corporate manager for <strong className="text-sagar-blue">{submittedData?.businessName}</strong> will contact you on <strong className="text-sagar-blue">{submittedData?.phone}</strong> within 24 hours.
                  </p>
                </div>
                <div className="w-full bg-sagar-blue/5 p-5 rounded-xl border border-sagar-blue/10 max-w-sm text-left flex flex-col gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wide text-sagar-blue/50 mb-1 border-b border-sagar-blue/10 pb-1.5">Submission Summary:</span>
                  <p className="text-[10px] font-bold text-sagar-blue flex justify-between"><span>Business Type:</span> <span>{submittedData?.businessType}</span></p>
                  <p className="text-[10px] font-bold text-sagar-blue flex justify-between"><span>Preferred Branch:</span> <span>{submittedData?.preferredBranch}</span></p>
                </div>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="bg-sagar-blue text-sagar-yellow hover:bg-sagar-yellow hover:text-sagar-blue transition-all duration-300 font-extrabold py-3 px-6 rounded-2xl text-xs shadow-md cursor-pointer mt-2"
                >
                  Send Another Request
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
