
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Calculator, BookOpen, FileSpreadsheet, Wallet,
  BarChart3, Users, ArrowRight
} from "lucide-react";

const services = [
  { icon: BookOpen, title: "Bookkeeping", desc: "Maintain organized records of your daily business transactions." },
  { icon: FileSpreadsheet, title: "Financial Statements", desc: "Prepare and understand essential financial statements." },
  { icon: Calculator, title: "GST Accounting", desc: "Organize GST records and accounting-related information." },
  { icon: Wallet, title: "Payroll Management", desc: "Support for salary records and payroll documentation." },
  { icon: BarChart3, title: "Financial Reporting", desc: "Understand business performance through clear reports." },
  { icon: Users, title: "Business Accounting", desc: "Accounting support for startups and established businesses." },
];

export default function Accounting() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#071629] text-white">
      <video autoPlay muted loop playsInline className="fixed inset-0 z-0 h-full w-full object-cover">
        <source src="/background.mp4" type="video/mp4" />
      </video>
      <div className="fixed inset-0 z-[1] bg-[#071629]/90" />

      <div className="relative z-10">
        <section className="flex min-h-[75vh] items-center px-6! py-30! md:px-16!">
          <div className="mx-auto grid items-center gap-12 md:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }}>
              <span className="inline-block rounded-full border border-[#C9A45C]/50 px-5! py-2! text-sm text-[#D6B56F]">ACCOUNTING SERVICES</span>
              <h1 className="mt-6! text-4xl font-bold leading-tight md:text-6xl">
                Numbers That
                <span className="block text-[#D6B56F]">Drive Your Business.</span>
              </h1>
              <p className="mt-6! max-w-xl text-lg leading-8 text-gray-300">
                Keep your business finances organized with practical accounting, bookkeeping and financial reporting support.
              </p>
              <Link to="/contact" className="mt-8! inline-flex items-center gap-3 rounded-full bg-[#C9A45C] px-7! py-4! font-semibold text-[#071629]">
                Discuss Your Needs <ArrowRight size={20} />
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, rotate: -10, scale: 0.8 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} transition={{ duration: 0.8 }}
              className="rounded-3xl border border-[#C9A45C]/30 bg-white/5 p-5! md:p-10! backdrop-blur-xl">
              <Calculator size={75} className="text-[#D6B56F]" />
              <h2 className="mt-7! text-3xl font-bold">Clarity In Every Number</h2>
              <p className="mt-4! leading-7 text-gray-400">Better financial records help you understand your business position and plan your next steps.</p>
              <div className="mt-8! grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-white/5 p-5!">
                  <BookOpen className="text-[#D6B56F]" />
                  <p className="mt-3! font-medium">Organized Records</p>
                </div>
                <div className="rounded-xl bg-white/5 p-5!">
                  <BarChart3 className="text-[#D6B56F]" />
                  <p className="mt-3! font-medium">Clear Reports</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="px-6! md:px-16!">
          <div className="mx-auto">
            <div className="mb-14! text-center">
              <p className="tracking-[4px] text-[#D6B56F]">WHAT WE OFFER</p>
              <h2 className="mt-4! text-3xl font-bold md:text-5xl">Accounting Made Simpler</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((item, i) => {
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

        <section className="px-6! py-24! md:px-16! flex justify-center items-center">
          <div className="mx-auto max-w-6xl rounded-3xl bg-[#C9A45C]/10 p-5! text-center md:p-16!">
            <h2 className="text-3xl font-bold md:text-4xl">Focus On Growing Your Business</h2>
            <p className="mx-auto mt-4! text-gray-300">Let us help you bring structure and clarity to your accounting processes.</p>
            <Link to="/contact" className="mt-8! inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-8! py-4! font-semibold text-[#071629]">Contact Our Team <ArrowRight size={20} /></Link>
          </div>
        </section>
      </div>
    </main>
  );
}
