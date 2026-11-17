
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Building2, BriefcaseBusiness, FileText, Users,
  Rocket, ClipboardCheck, ArrowRight
} from "lucide-react";

const registrationTypes = [
  { icon: Building2, title: "Private Limited Company", desc: "Guidance for setting up a private limited company." },
  { icon: BriefcaseBusiness, title: "LLP Registration", desc: "Explore Limited Liability Partnership registration." },
  { icon: Users, title: "Partnership Firm", desc: "Support with partnership firm formation and documentation." },
  { icon: FileText, title: "Proprietorship", desc: "Understand registration requirements for proprietorship businesses." },
  { icon: Rocket, title: "Startup Registration", desc: "Guidance on relevant startup registration processes." },
  { icon: ClipboardCheck, title: "Documentation Support", desc: "Assistance with required documents and application procedures." },
];

const steps = [
  "Discuss your business structure",
  "Understand the required documents",
  "Prepare the registration application",
  "Complete the applicable registration process",
];

export default function FirmRegistration() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#071629] text-white">
      <video autoPlay muted loop playsInline className="fixed inset-0 z-0 h-full w-full object-cover">
        <source src="/background.mp4" type="video/mp4" />
      </video>
      <div className="fixed inset-0 z-[1] bg-[#071629]/90" />

      <div className="relative z-10">
        <section className="flex min-h-[75vh] items-center px-6! py-30! md:px-16!">
          <div className="mx-auto grid items-center gap-12 md:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -45 }} animate={{ opacity: 1, x: 0 }}>
              <span className="inline-block rounded-full border border-[#C9A45C]/50 px-5! py-2! text-sm text-[#D6B56F]">FIRM REGISTRATION</span>
              <h1 className="mt-6! text-4xl font-bold leading-tight md:text-6xl">
                Start Your Business
                <span className="block text-[#D6B56F]">With Confidence.</span>
              </h1>
              <p className="mt-6! text-lg leading-8 text-gray-300">
                From choosing a business structure to understanding registration requirements, get guidance for your business journey.
              </p>
              <Link to="/contact" className="mt-8! inline-flex items-center gap-3 rounded-full bg-[#C9A45C] px-7! py-4! font-semibold text-[#071629]">
                Start Registration <ArrowRight size={20} />
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}
              className="relative rounded-3xl border border-[#C9A45C]/30 bg-white/5 p-10! backdrop-blur-xl">
              <Building2 size={85} className="text-[#D6B56F]" />
              <h2 className="mt-7! text-3xl font-bold">Build Your Foundation</h2>
              <p className="mt-4! leading-7 text-gray-400">Choose a suitable business structure based on your ownership, goals and legal requirements.</p>
              <div className="mt-8! h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div initial={{ width: 0 }} animate={{ width: "85%" }} transition={{ duration: 1.5 }} className="h-full rounded-full bg-[#C9A45C]" />
              </div>
              <p className="mt-3! text-sm text-gray-400">Plan · Prepare · Register</p>
            </motion.div>
          </div>
        </section>

        <section className="px-6! md:px-16!">
          <div className="mx-auto">
            <div className="mb-14! text-center">
              <p className="tracking-[4px] text-[#D6B56F]">BUSINESS STRUCTURES</p>
              <h2 className="mt-4! text-3xl font-bold md:text-5xl">Choose Your Business Type</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {registrationTypes.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                    className="rounded-2xl border border-white/10 bg-white/5 p-8! transition hover:-translate-y-2 hover:border-[#C9A45C]/60">
                    <Icon size={40} className="text-[#D6B56F]" />
                    <h3 className="mt-6! text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3! leading-7 text-gray-400">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-6! py-24! md:px-16! flex justify-center">
          <div className="mx-auto ">
            <div className="text-center">
              <p className="tracking-[4px] text-[#D6B56F]">OUR PROCESS</p>
              <h2 className="mt-4! text-3xl font-bold md:text-5xl">How We Help You Get Started</h2>
            </div>
            <div className="mt-12! space-y-3!">
              {steps.map((step, i) => (
                <motion.div key={step} initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  className="flex items-center gap-5 rounded-xl border border-white/10 bg-white/5 p-4!">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C9A45C] font-bold text-[#071629]">{i + 1}</span>
                  <p className="text-lg font-medium">{step}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6! pb-24! text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Have A Business Idea?</h2>
          <p className="mt-4! text-gray-400">Let's discuss the right registration path for your business.</p>
          <Link to="/contact" className="mt-8! inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-8! py-4! font-semibold text-[#071629]">Talk To Us <ArrowRight size={20} /></Link>
        </section>
      </div>
    </main>
  );
}
