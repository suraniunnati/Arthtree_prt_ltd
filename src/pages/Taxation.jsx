
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Receipt, FileText, Calculator, ShieldCheck,
  ArrowRight, CheckCircle2, TrendingUp
} from "lucide-react";

const services = [
  { icon: FileText, title: "Income Tax Return", desc: "Guidance for individual and business income tax return filing." },
  { icon: Receipt, title: "GST Registration", desc: "Support with GST registration and documentation." },
  { icon: Calculator, title: "GST Return Filing", desc: "Organized GST return preparation and filing assistance." },
  { icon: TrendingUp, title: "Tax Planning", desc: "Plan your taxes with a better understanding of applicable rules." },
  { icon: ShieldCheck, title: "Business Taxation", desc: "Tax compliance guidance for growing businesses." },
  { icon: FileText, title: "Tax Consultation", desc: "Understand your tax responsibilities with professional guidance." },
];

export default function Taxation() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#071629] text-white">
      <video autoPlay muted loop playsInline className="fixed inset-0 z-0 h-full w-full object-cover">
        <source src="/background.mp4" type="video/mp4" />
      </video>
      <div className="fixed inset-0 z-[1] bg-[#071629]/90" />

      <div className="relative z-10">
        <section className="relative flex items-center px-6! py-30! md:px-16!">
          <div className="mx-auto grid items-center gap-12 md:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <span className="mb-5! inline-block rounded-full border border-[#C9A45C]/50 px-5! py-2! text-sm text-[#D6B56F]">
                TAXATION SERVICES
              </span>
              <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                Smart Tax Planning.
                <span className="block text-[#D6B56F]">Better Financial Future.</span>
              </h1>
              <p className="mt-6! max-w-xl text-lg leading-8 text-gray-300">
                Simplify your tax responsibilities with reliable taxation, GST and compliance guidance for individuals and businesses.
              </p>
              <Link to="/contact" className="mt-8! inline-flex items-center gap-3 rounded-full bg-[#C9A45C] px-7! py-4! font-semibold text-[#071629] transition hover:bg-white">
                Get Tax Assistance <ArrowRight size={20} />
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}>
              <div className="rounded-3xl border border-[#C9A45C]/30 bg-white/5 p-8! shadow-2xl backdrop-blur-xl">
                <Receipt size={65} className="mb-6! text-[#D6B56F]" />
                <h2 className="text-3xl font-semibold">Stay Compliant</h2>
                <p className="mt-4! leading-7 text-gray-300">
                  Keep your tax records organized and understand your filing requirements with structured professional support.
                </p>
                <div className="mt-8! space-y-4!">
                  {["Income tax guidance", "GST support", "Business compliance"].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-gray-200">
                      <CheckCircle2 className="text-[#D6B56F]" size={20} /> {item}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="px-6! md:px-16!">
          <div className="mx-auto">
            <div className="mb-14! text-center">
              <p className="font-semibold tracking-[4px] text-[#D6B56F]">OUR SERVICES</p>
              <h2 className="mt-4! text-3xl font-bold md:text-5xl">Complete Taxation Solutions</h2>
              <p className="mx-auto mt-5! text-gray-400">Practical support for your personal and business taxation needs.</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, i) => {
                const Icon = service.icon;
                return (
                  <motion.div key={service.title} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                    className="group rounded-2xl border border-white/10 bg-white/5 p-8! backdrop-blur-lg transition duration-300 hover:-translate-y-2 hover:border-[#C9A45C]/60">
                    <Icon size={38} className="text-[#D6B56F] transition group-hover:scale-110" />
                    <h3 className="mt-6! text-xl font-semibold">{service.title}</h3>
                    <p className="mt-3! leading-7 text-gray-400">{service.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-6! py-24! md:px-16! flex justify-center items-center">
          <div className="mx-auto max-w-6xl rounded-3xl border border-[#C9A45C]/30 bg-[#C9A45C]/10 p-10! text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Need Help With Your Taxes?</h2>
            <p className="mx-auto mt-4! max-w-2xl text-gray-300">Connect with our team to understand the right taxation support for your requirements.</p>
            <Link to="/contact" className="mt-8! inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-8! py-4! font-semibold text-[#071629]">
              Contact Us <ArrowRight size={20} />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
