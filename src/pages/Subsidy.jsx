
import { motion } from "framer-motion";

import { Link } from "react-router-dom";
import {
  HandCoins, Factory, BriefcaseBusiness, Landmark,
  FileCheck, Lightbulb, ArrowRight
} from "lucide-react";

const schemes = [
  { icon: Factory, title: "MSME Subsidy Guidance", desc: "Explore government support options available for eligible MSME businesses." },
  { icon: HandCoins, title: "Machinery Subsidy", desc: "Understand possible assistance for eligible machinery and equipment investments." },
  { icon: BriefcaseBusiness, title: "Business Subsidies", desc: "Explore financial support programs for business development." },
  { icon: Landmark, title: "Government Schemes", desc: "Get guidance to identify relevant central and state government schemes." },
  { icon: FileCheck, title: "Eligibility Assessment", desc: "Understand scheme conditions and required documentation." },
  { icon: Lightbulb, title: "Application Assistance", desc: "Get support in understanding application procedures and documentation." },
];

const steps = [
  "Understand your business requirements",
  "Identify potentially relevant schemes",
  "Review eligibility and documentation",
  "Get guidance with the application process",
];

export default function Subsidy() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#071629] text-white">
      <video autoPlay muted loop playsInline className="fixed inset-0 z-0 h-full w-full object-cover">
        <source src="/background.mp4" type="video/mp4" />
      </video>
      <div className="fixed inset-0 z-[1] bg-[#071629]/90" />

      <div className="relative z-10">
        <section className="flex min-h-[75vh] items-center px-6! py-30! md:px-16!">
          <div className="mx-5! grid items-center gap-12 md:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -45 }} animate={{ opacity: 1, x: 0 }}>
              <span className="inline-block rounded-full border border-[#C9A45C]/50 px-5! py-2! text-sm text-[#D6B56F]">SUBSIDY GUIDANCE</span>
              <h1 className="mt-6! text-4xl font-bold leading-tight md:text-6xl">
                Unlock Opportunities.
                <span className="block text-[#D6B56F]">Grow Your Business.</span>
              </h1>
              <p className="mt-6! text-lg leading-8 text-gray-300">
                Discover government schemes and subsidy opportunities that may support your business, subject to eligibility and applicable guidelines.
              </p>
              <Link to="/contact" className="mt-8! inline-flex items-center gap-3 rounded-full bg-[#C9A45C] px-7! py-4! font-semibold text-[#071629]">
                Explore Opportunities <ArrowRight size={20} />
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}
              className="relative mx-auto md:ml-20! flex h-80 w-80 items-center justify-center rounded-full border border-[#C9A45C]/30 bg-[#C9A45C]/5 shadow-[0_0_100px_rgba(201,164,92,0.15)] md:h-96 md:w-96">
              <div className="absolute inset-8 rounded-full border border-dashed border-[#C9A45C]/40" />
              <div className="flex h-44 w-44 items-center justify-center rounded-full bg-[#C9A45C]/15">
                <HandCoins size={100} className="text-[#D6B56F]" />
              </div>
            </motion.div>
          </div>
        </section>

        <section className="px-6! md:px-16!">
          <div className="mx-auto">
            <div className="mb-14! text-center">
              <p className="tracking-[4px] text-[#D6B56F]">OUR SUPPORT</p>
              <h2 className="mt-4! text-3xl font-bold md:text-5xl">Find The Right Opportunities</h2>
              <p className="mx-auto mt-5! text-gray-400">Explore different types of government support and subsidy guidance for your business.</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {schemes.map((item, i) => {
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
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <p className="tracking-[4px] text-[#D6B56F]">HOW IT WORKS</p>
              <h2 className="mt-4! text-3xl font-bold md:text-5xl">Your Journey To Subsidy Guidance</h2>
            </div>
            <div className="mt-12! grid gap-5 sm:grid-cols-2">
              {steps.map((step, i) => (
                <motion.div key={step} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-7!">
                  <span className="text-3xl font-bold text-[#D6B56F]">0{i + 1}</span>
                  <h3 className="mt-4! text-lg font-semibold">{step}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6! pb-24! text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Let's Explore Your Business Opportunities</h2>
          <p className="mx-auto mt-4! text-gray-400">Connect with us to discuss schemes that may be relevant to your business.</p>
          <Link to="/contact" className="mt-8! inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-8! py-4! font-semibold text-[#071629]">Contact Us <ArrowRight size={20} /></Link>
          <p className="mx-auto mt-5! text-xs leading-6 text-gray-500">
            Scheme availability, benefits and eligibility depend on current government policies and approval by the relevant authorities. Subsidy approval is not guaranteed.
          </p>
        </section>
      </div>
    </main>
  );
}
