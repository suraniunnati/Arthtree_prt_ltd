
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Sprout } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const stats = [
  { number: "01", label: "Clear point of contact" },
  { number: "360°", label: "Support across key needs" },
  { number: "YOU", label: "At the centre of every step" },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0B2238] px-5! py-16! text-white md:px-12! lg:px-20! lg:py-28!"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border border-[#D4AF62]/10" />
      <div className="pointer-events-none absolute -right-10 top-10 h-52 w-52 rounded-full border border-[#D4AF62]/10" />

      <div className="relative mx-auto grid items-center gap-16 lg:grid-cols-2 lg:gap-20">

        {/* LEFT: Growth graphic */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative mx-auto w-full"
        >
          {/* Main graphic card */}
          <div className="relative overflow-hidden border border-[#D4AF62]/20 bg-gradient-to-br from-[#17394F] via-[#102E44] to-[#071A2D] px-6! pb-8! pt-7! sm:px-9! sm:pt-9!">

            {/* Card header */}
            <div className="mb-12! flex justify-between gap-4 text-[8px] font-medium tracking-[2px] text-[#A9BBC6] sm:text-[9px]">
              <span>ARTHTREE / FINANCIAL PARTNERS</span>
              <span>EST. WITH PURPOSE</span>
            </div>

            {/* Heading */}
            <h2 className="relative z-10 font-serif text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
              Grow
              <br />
              <span className="text-[#D4AF62]">forward.</span>
            </h2>

            {/* Decorative circles */}
            <div className="pointer-events-none absolute -right-20 top-24 h-64 w-64 rounded-full border border-[#D4AF62]/10" />
            <div className="pointer-events-none absolute -right-10 top-36 h-48 w-48 rounded-full border border-[#D4AF62]/10" />

            {/* Animated growth chart */}
            <div className="relative mt-7! h-32 w-full sm:h-40">
              <svg
                viewBox="0 0 500 150"
                className="h-full w-full overflow-visible"
                fill="none"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D4AF62" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#D4AF62" stopOpacity="0" />
                  </linearGradient>
                </defs>

                <motion.path
                  d="M0 125 C60 115 70 120 115 105 S180 120 230 90 S290 100 330 75 S410 50 500 20 L500 150 L0 150 Z"
                  fill="url(#chartFill)"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                />

                <motion.path
                  d="M0 125 C60 115 70 120 115 105 S180 120 230 90 S290 100 330 75 S410 50 500 20"
                  stroke="#D4AF62"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: "easeInOut", delay: 0.3 }}
                />
              </svg>
            </div>

            {/* Bottom label */}
            <div className="mt-3! flex items-center gap-2 text-[9px] tracking-wider text-[#D4AF62]">
              <TrendingUp size={13} />
              Steady progress...
            </div>
          </div>

          {/* Floating gold badge */}
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-7 right-[-10px] flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 border-[#0B2238] bg-[#D4AF62] text-center text-[#071A35] shadow-xl sm:-right-5 sm:h-28 sm:w-28"
          >
            <Sprout size={20} strokeWidth={1.5} />
            <span className="mt-1! text-[8px] font-bold tracking-[1px]">
              ROOTED IN
            </span>
            <span className="text-[9px] font-bold tracking-[1px]">
              YOUR SUCCESS
            </span>
          </motion.div>
        </motion.div>

        {/* RIGHT: About content */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative"
        >
          {/* Label */}
          <div className="mb-6! flex items-center gap-3">
            <span className="h-px w-8 bg-[#D4AF62]" />
            <span className="text-[10px] font-semibold tracking-[3px] text-[#D4AF62]">
              ABOUT ARTHTREE
            </span>
          </div>

          {/* Heading */}
          <h2 className="font-serif text-4xl leading-[1.1] sm:text-5xl lg:text-[54px]">
            Good decisions start
            <br />
            with <span className="text-[#D4AF62]">clear advice.</span>
          </h2>

          {/* Description */}
          <p className="mt-7! text-sm leading-7 text-[#C1CDD5]">
            Arthtree is a financial advisory and business support partner
            focused on making important processes easier to understand. We
            bring essential services together, so individuals, professionals
            and businesses can move forward with clarity.
          </p>

          <p className="mt-4! text-sm leading-7 text-[#C1CDD5]">
            Our approach is simple: listen carefully, explain your options,
            and help you understand the next step.
          </p>

          {/* Button */}
          <a
            href="#contact"
            className="group mt-7! inline-flex items-center gap-3 bg-[#D4AF62] px-6! py-3! text-xs font-bold text-[#071A35] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
          >
            Get to Know Us
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

          {/* Stats */}
          <div className="mt-10! grid grid-cols-3 gap-4 border-t border-white/10 pt-7!">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <h3 className="font-serif text-2xl text-[#D4AF62] sm:text-3xl">
                  {stat.number}
                </h3>
                <p className="mt-2! max-w-[130px] text-[10px] leading-5 text-[#AEBFC9]">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
