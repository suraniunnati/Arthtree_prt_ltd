
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ShieldCheck, HeartPulse, Car, Users, Building2,
  ArrowRight, CheckCircle2
} from "lucide-react";

const insuranceTypes = [
  { icon: HeartPulse, title: "Health Insurance", desc: "Explore health coverage options for individuals and families." },
  { icon: Users, title: "Life Insurance", desc: "Understand life insurance plans designed for financial protection." },
  { icon: ShieldCheck, title: "Term Insurance", desc: "Explore term plans based on your protection requirements." },
  { icon: Car, title: "Motor Insurance", desc: "Guidance for vehicle insurance and policy options." },
  { icon: Building2, title: "Business Insurance", desc: "Explore insurance options for business assets and operations." },
  { icon: Users, title: "Family Protection", desc: "Review suitable protection options for your family." },
];

export default function Insurance() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#071629] text-white">
      <video autoPlay muted loop playsInline className="fixed inset-0 z-0 h-full w-full object-cover">
        <source src="/background.mp4" type="video/mp4" />
      </video>
      <div className="fixed inset-0 z-[1] bg-[#071629]/90" />

      <div className="relative z-10">
        <section className="flex min-h-[75vh] items-center px-6! py-24! md:px-16!">
          <div className="mx-auto grid items-center  gap-12 md:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}>
              <span className="inline-block rounded-full border border-[#C9A45C]/50 px-5! py-2! text-sm text-[#D6B56F]">INSURANCE SERVICES</span>
              <h1 className="mt-6! text-4xl font-bold leading-tight md:text-6xl">
                Protect What
                <span className="block text-[#D6B56F]">Matters Most.</span>
              </h1>
              <p className="mt-6! text-lg leading-8 text-gray-300">
                Make informed insurance decisions with guidance on protection plans for your life, health, vehicle and business.
              </p>
              <Link to="/contact" className="mt-8! inline-flex items-center gap-3 rounded-full bg-[#C9A45C] px-7! py-4! font-semibold text-[#071629]">
                Explore Insurance <ArrowRight size={20} />
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}
              className="relative mx-auto flex! h-80 w-80 items-center justify-center rounded-full border border-[#C9A45C]/40 bg-[#C9A45C]/5 shadow-[0_0_100px_rgba(201,164,92,0.15)] md:h-96 md:w-96">
              <div className="absolute inset-8 rounded-full border border-dashed border-[#C9A45C]/40" />
              <div className="flex h-40 w-40 items-center justify-center rounded-full bg-[#C9A45C]/15">
                <ShieldCheck size={100} className="text-[#D6B56F]" />
              </div>
            </motion.div>
          </div>
        </section>

        <section className="px-6! py-5! md:px-16!">
          <div className="mx-auto">
            <div className="mb-14! text-center">
              <p className="tracking-[4px] text-[#D6B56F]">OUR COVERAGE OPTIONS</p>
              <h2 className="mt-4! text-3xl font-bold md:text-5xl">Insurance For Every Stage</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {insuranceTypes.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                    className="rounded-2xl border border-white/10 bg-white/5 p-8! backdrop-blur-lg transition hover:-translate-y-2 hover:border-[#C9A45C]/60">
                    <Icon size={40} className="text-[#D6B56F]" />
                    <h3 className="mt-6! text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3! leading-7 text-gray-400">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-6! py-24! md:px-16!">
          <div className="mx-auto grid gap-12 rounded-3xl border border-[#C9A45C]/30 bg-white/5 p-3! md:grid-cols-2 md:p-14!">
            <div>
              <p className="tracking-[3px] text-[#D6B56F]">WHY PLAN AHEAD?</p>
              <h2 className="mt-4! text-3xl font-bold">Build A Stronger Safety Net</h2>
              <p className="mt-4! leading-7 text-gray-400">Understand policy features, coverage limits and exclusions before making an insurance decision.</p>
            </div>
            <div className="space-y-5!">
              {["Understand your coverage needs", "Compare available policy options", "Review policy terms and exclusions", "Choose based on your requirements"].map((item) => (
                <div key={item} className="flex gap-3 text-gray-200">
                  <CheckCircle2 className="shrink-0 text-[#D6B56F]" /> {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6! pb-24! text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Let's Find The Right Protection</h2>
          <p className="mt-4! text-gray-400">Talk to our team about your insurance requirements.</p>
          <Link to="/contact" className="mt-8! inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-8! py-4! font-semibold text-[#071629]">Get In Touch <ArrowRight size={20} /></Link>
        </section>
      </div>
    </main>
  );
}
