import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck, HeartPulse, Car, Users, Building2,
  ArrowRight, CheckCircle2, X, LoaderCircle, Send,
} from "lucide-react";

const insuranceTypes = [
  { icon: HeartPulse, title: "Health Insurance", desc: "Explore health coverage options for individuals and families." },
  { icon: Users, title: "Life Insurance", desc: "Understand life insurance plans designed for financial protection." },
  { icon: ShieldCheck, title: "Term Insurance", desc: "Explore term plans based on your protection requirements." },
  { icon: Car, title: "Motor Insurance", desc: "Guidance for vehicle insurance and policy options." },
  { icon: Building2, title: "Business Insurance", desc: "Explore insurance options for business assets and operations." },
  { icon: Users, title: "Family Protection", desc: "Review suitable protection options for your family." },
];

const GOOGLE_SCRIPT_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";

export default function Insurance() {
  const [selectedInsurance, setSelectedInsurance] = useState(null);
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [isPreparing, setIsPreparing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "", number: "", email: "", city: "",
    insuranceAssistanceOption: "", applicantType: "",
    coverageAmount: "", bestTimeToCall: "", message: "",
  });

  const handleEnquire = (insurance) => {
    setSelectedInsurance(insurance);
    setFormData((prev) => ({
      ...prev,
      insuranceAssistanceOption: insurance.title,
    }));
    setSubmitMessage("");
    setIsPreparing(true);
    window.setTimeout(() => {
      setIsPreparing(false);
      setShowEnquiry(true);
    }, 1300);
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitMessage("");

    if (GOOGLE_SCRIPT_URL === "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE") {
      setSubmitMessage("Please connect your Google Sheet first by adding your Apps Script Web App URL.");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = new URLSearchParams({
        ...formData,
        insuranceAssistanceOption: selectedInsurance?.title || formData.insuranceAssistanceOption,
        submittedAt: new Date().toISOString(),
      });

      // no-cors does not allow the browser to verify Google's response.
      // Confirm a test entry in the Google Sheet before using this live.
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: payload,
      });

      setSubmitMessage("Your enquiry has been sent. Our team will contact you soon.");
      setFormData({
        name: "", number: "", email: "", city: "",
        insuranceAssistanceOption: selectedInsurance?.title || "",
        applicantType: "", coverageAmount: "", bestTimeToCall: "", message: "",
      });
    } catch (error) {
      setSubmitMessage("Unable to send your enquiry right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const EnquiryIcon = selectedInsurance?.icon || ShieldCheck;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#071629] text-white">
      <video autoPlay muted loop playsInline className="fixed inset-0 z-0 h-full w-full object-cover">
        <source src="/background.mp4" type="video/mp4" />
      </video>
      <div className="fixed inset-0 z-[1] bg-[#071629]/90" />

      <div className="relative z-10">
        {/* HERO */}
        <section className="flex min-h-[75vh] items-center px-6! py-30! md:px-20!">
          <div className="mx-auto grid items-center justify-items-center gap-12 md:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}>
              <span className="inline-block rounded-full border border-[#C9A45C]/50 px-5! py-2! text-sm text-[#D6B56F]">
                INSURANCE SERVICES
              </span>
              <h1 className="mt-6! text-4xl font-bold leading-tight md:text-6xl">
                Protect What
                <span className="block text-[#D6B56F]">Matters Most.</span>
              </h1>
              <p className="mt-6! text-lg leading-8 text-gray-300">
                Make informed insurance decisions with guidance on protection plans for your life, health, vehicle and business.
              </p>
              <a href="#insurance-options" className="mt-8! inline-flex items-center gap-3 rounded-full bg-[#C9A45C] px-7! py-4! font-semibold text-[#071629] transition hover:bg-white">
                Explore Insurance <ArrowRight size={20} />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto flex h-80 w-80 items-center justify-center rounded-full border border-[#C9A45C]/40 bg-[#C9A45C]/5 shadow-[0_0_100px_rgba(201,164,92,0.15)] md:h-96 md:w-96"
            >
              <div className="absolute inset-8 rounded-full border border-dashed border-[#C9A45C]/40" />
              <div className="flex h-40 w-40 items-center justify-center rounded-full bg-[#C9A45C]/15">
                <ShieldCheck size={100} className="text-[#D6B56F]" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* INSURANCE OPTIONS */}
        <section id="insurance-options" className="px-6! py-5! md:px-16!">
          <div className="mx-auto">
            <div className="mb-14! text-center">
              <p className="tracking-[4px] text-[#D6B56F]">OUR COVERAGE OPTIONS</p>
              <h2 className="mt-4! text-3xl font-bold md:text-5xl">Insurance For Every Stage</h2>
              <p className="mx-auto mt-4! text-gray-400">
                Select an insurance option to send an enquiry. Our team can help you understand the available choices.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {insuranceTypes.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -8 }}
                    className="rounded-2xl border border-white/10 bg-white/5 p-8! backdrop-blur-lg transition hover:border-[#C9A45C]/60"
                  >
                    <Icon size={40} className="text-[#D6B56F]" />
                    <h3 className="mt-6! text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3! leading-7 text-gray-400">{item.desc}</p>
                    <button
                      type="button"
                      onClick={() => handleEnquire(item)}
                      className="mt-6! inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-5! py-3! text-sm font-semibold text-[#071629] transition hover:bg-white"
                    >
                      Enquire Now <ArrowRight size={17} />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* WHY PLAN AHEAD */}
        <section className="px-6! py-24! md:px-16!">
          <div className="mx-auto grid gap-12 justify-items-center rounded-3xl border border-[#C9A45C]/30 bg-white/5 p-3! md:grid-cols-2 md:p-14!">
            <div>
              <p className="tracking-[3px] text-[#D6B56F]">WHY PLAN AHEAD?</p>
              <h2 className="mt-4! text-3xl font-bold">Build A Stronger Safety Net</h2>
              <p className="mt-4! leading-7 text-gray-400">
                Understand policy features, coverage limits and exclusions before making an insurance decision.
              </p>
            </div>
            <div className="space-y-5!">
              {[
                "Understand your coverage needs",
                "Compare available policy options",
                "Review policy terms and exclusions",
                "Choose based on your requirements",
              ].map((item) => (
                <div key={item} className="flex gap-3 text-gray-200">
                  <CheckCircle2 className="shrink-0 text-[#D6B56F]" /> {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6! pb-24! text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Let&apos;s Find The Right Protection</h2>
          <p className="mt-4! text-gray-400">Talk to our team about your insurance requirements.</p>
          <a href="#insurance-options" className="mt-8! inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-8! py-4! font-semibold text-[#071629] transition hover:bg-white">
            Explore Options <ArrowRight size={20} />
          </a>
        </section>
      </div>

      {/* INSURANCE-SPECIFIC LOADING */}
      <AnimatePresence>
        {isPreparing && (
          <motion.div
            key="insurance-preparing"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[130] flex items-center justify-center bg-[#030b16]/95 p-5! backdrop-blur-lg"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="w-full max-w-sm rounded-3xl border border-[#C9A45C]/30 bg-[#0b1d32] p-8! text-center shadow-2xl"
            >
              <div className="relative mx-auto mb-7 flex h-28 w-28 items-center justify-center">
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-dashed border-[#D6B56F]/70"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  className="absolute inset-3 rounded-full border border-[#D6B56F]/45"
                  animate={{ rotate: -360, scale: [1, 1.06, 1] }}
                  transition={{
                    rotate: { duration: 5, repeat: Infinity, ease: "linear" },
                    scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                  }}
                />
                <motion.div
                  className="absolute inset-[22px] rounded-full bg-[#C9A45C]/10 shadow-[0_0_30px_rgba(201,164,92,0.18)]"
                  animate={{ scale: [0.92, 1.08, 0.92] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#D6B56F]/50 bg-[#102943] text-[#D6B56F]"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                >
                  <EnquiryIcon size={30} strokeWidth={1.8} />
                </motion.div>
                <motion.span
                  className="absolute right-1 top-5 h-2.5 w-2.5 rounded-full bg-[#D6B56F] shadow-[0_0_12px_rgba(214,168,79,0.8)]"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                />
                <motion.span
                  className="absolute bottom-3 left-2 h-2 w-2 rounded-full bg-[#f5d58d]"
                  animate={{ scale: [1, 1.6, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.7, repeat: Infinity }}
                />
              </div>
              <p className="text-xs uppercase tracking-[3px] text-[#D6B56F]">Arthtree Financial Solutions</p>
              <h2 className="mt-4! text-2xl font-semibold text-white">Preparing Your Enquiry</h2>
              <p className="mt-3! text-sm leading-6 text-gray-400">
                {selectedInsurance?.title || "Insurance"} — please wait while we prepare your enquiry form.
              </p>
              <div className="mt-6! h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: "0%" }} animate={{ width: "100%" }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                  className="h-full rounded-full bg-[#C9A45C]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* INSURANCE ENQUIRY FORM */}
      <AnimatePresence>
        {showEnquiry && (
          <motion.div
            key="insurance-enquiry-form"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setShowEnquiry(false)}
            className=" fixed inset-0 z-[140] flex items-center justify-center overflow-y-auto bg-black/85 p-3! backdrop-blur-md sm:p-5!"
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
              className="insurance-enquiry-form relative my-auto max-h-[94dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#C9A45C]/40 bg-[#0b1d32] p-5! shadow-2xl sm:p-8! md:p-10!"
            >
              <button
                type="button" onClick={() => setShowEnquiry(false)}
                aria-label="Close enquiry form"
                className="absolute right-4 top-4 rounded-full bg-white/10 p-2! text-white transition hover:bg-[#C9A45C] hover:text-[#071629]"
              >
                <X size={21} />
              </button>

              <div className="mb-7! border-b border-white/10 pb-6! pr-10!">
                <span className="text-xs uppercase tracking-[3px] text-[#D6B56F]">Arthtree Financial Solutions</span>
                <h2 className="mt-3! text-2xl font-bold text-white sm:text-3xl">Insurance Enquiry Form</h2>
                <p className="mt-2! text-sm text-gray-400">Share your details and our team will get in touch with you.</p>
                {selectedInsurance && (
                  <div className="mt-4! inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/30 bg-[#C9A45C]/10 px-4! py-2! text-sm text-[#D6B56F]">
                    <selectedInsurance.icon size={17} /> {selectedInsurance.title}
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2! block text-sm text-gray-300">Name *</label>
                  <input name="name" value={formData.name} onChange={handleFormChange} required autoComplete="name" placeholder="Enter your full name"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4! py-3! text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#C9A45C]" />
                </div>
                <div>
                  <label className="mb-2! block text-sm text-gray-300">Number *</label>
                  <input name="number" type="tel" value={formData.number} onChange={handleFormChange} required pattern="[0-9+() -]{7,18}" autoComplete="tel" placeholder="Enter mobile number"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4! py-3! text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#C9A45C]" />
                </div>
                <div>
                  <label className="mb-2! block text-sm text-gray-300">Email *</label>
                  <input name="email" type="email" value={formData.email} onChange={handleFormChange} required autoComplete="email" placeholder="Enter email address"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4! py-3! text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#C9A45C]" />
                </div>
                <div>
                  <label className="mb-2! block text-sm text-gray-300">City *</label>
                  <input name="city" value={formData.city} onChange={handleFormChange} required autoComplete="address-level2" placeholder="Enter your city"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4! py-3! text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#C9A45C]" />
                </div>
                <div>
                  <label className="mb-2! block text-sm text-gray-300">Insurance Assistance Option *</label>
                  <select name="insuranceAssistanceOption" value={formData.insuranceAssistanceOption} onChange={handleFormChange} required
                    className="w-full rounded-xl border border-white/10 bg-[#10243b] px-4! py-3! text-sm text-white outline-none focus:border-[#C9A45C]">
                    <option value="">Select insurance type</option>
                    {insuranceTypes.map((insurance) => <option key={insurance.title} value={insurance.title}>{insurance.title}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-2! block text-sm text-gray-300">I am *</label>
                  <select name="applicantType" value={formData.applicantType} onChange={handleFormChange} required
                    className="w-full rounded-xl border border-white/10 bg-[#10243b] px-4! py-3! text-sm text-white outline-none focus:border-[#C9A45C]">
                    <option value="">Select your profile</option>
                    <option value="Salaried">Salaried</option>
                    <option value="Self-employed">Self-employed</option>
                    <option value="Business Owner">Business Owner</option>
                    <option value="Student">Student</option>
                    <option value="Homemaker">Homemaker</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
               
                <div>
                  <label className="mb-2! block text-sm text-gray-300">Best Time to Call *</label>
                  <select name="bestTimeToCall" value={formData.bestTimeToCall} onChange={handleFormChange} required
                    className="w-full rounded-xl border border-white/10 bg-[#10243b] px-4! py-3! text-sm text-white outline-none focus:border-[#C9A45C]">
                    <option value="">Select preferred time</option>
                    <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
                    <option value="Afternoon (12 PM - 4 PM)">Afternoon (12 PM - 4 PM)</option>
                    <option value="Evening (4 PM - 7 PM)">Evening (4 PM - 7 PM)</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-2! block text-sm text-gray-300">Anything Else We Should Know?</label>
                  <textarea name="message" value={formData.message} onChange={handleFormChange} rows={4} placeholder="Write any additional information (optional)"
                    className="w-full resize-y rounded-xl border border-white/10 bg-white/5 px-4! py-3! text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#C9A45C]" />
                </div>

                {submitMessage && (
                  <div role="status" className="sm:col-span-2 rounded-xl border border-[#C9A45C]/30 bg-[#C9A45C]/10 p-3! text-sm leading-6 text-[#f2d28e]">
                    {submitMessage}
                  </div>
                )}

                <div className="sm:col-span-2 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <button type="button" onClick={() => setShowEnquiry(false)}
                    className="rounded-full border border-white/15 px-6! py-3! text-sm font-semibold text-gray-300 transition hover:bg-white/10">
                    Cancel
                  </button>
                  <button type="submit" disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A45C] px-7! py-3! text-sm font-bold text-[#071629] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60">
                    {isSubmitting ? <><LoaderCircle size={18} className="animate-spin" /> Submitting...</> : <>Submit Enquiry <Send size={17} /></>}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
