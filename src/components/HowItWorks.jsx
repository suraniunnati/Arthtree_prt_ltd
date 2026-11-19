
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Share Your Needs",
    description: "Tell us about your goals and requirements.",
  },
  {
    number: "02",
    title: "Get Expert Advice",
    description: "Explore suitable options with our team.",
  },
  {
    number: "03",
    title: "Complete the Process",
    description: "Understand documents, steps and formalities.",
  },
  {
    number: "04",
    title: "Move Forward",
    description: "Take your next step with more confidence.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="how-it-works"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full border border-[#D4AF62]/10" />
      <div className="pointer-events-none absolute -right-10 top-24 h-52 w-52 rounded-full border border-[#D4AF62]/10" />

      <div className="relative mx-auto grid max-w-[1450px] items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6! flex items-center gap-3">
            <span className="h-px w-8 bg-[#D4AF62]" />
            <span className="text-[10px] font-semibold tracking-[3px] text-[#D4AF62]">
              HOW IT WORKS
            </span>
          </div>

          <h2 className="font-serif text-4xl leading-[1.1] sm:text-5xl lg:text-[54px]">
            Four steps.
            <br />
            <span className="text-[#D4AF62]">One clear path.</span>
          </h2>

          <p className="mt-6! max-w-[340px] text-sm leading-7 text-[#B8C7D0]">
            Getting started shouldn't feel complicated. We make the process
            more approachable by keeping each step clear.
          </p>

          <a
            href="#contact"
            className="contact-btn group"
          >
            Start a Conversation
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </motion.div>

        {/* Right steps */}
        <div className="relative">

          {/* Timeline line */}
          <div className="absolute bottom-8 left-[22px] top-8 w-px bg-[#D4AF62]/20 sm:left-[22px]" />

          <div className="flex flex-col">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
                className="Timeline-line-part group"
              >
                {/* Number */}
                <div className="number ">
                  {step.number}
                </div>

                {/* Text */}
                <div className="flex-1">
                  <h3 className="font-serif text-lg text-white transition-colors duration-300 group-hover:text-[#D4AF62] sm:text-xl">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-[#AABBC6]">
                    {step.description}
                  </p>
                </div>

                {/* Arrow */}
                <ArrowRight
                  size={16}
                  className="arrow shrink-0 text-[#D4AF62] transition-transform duration-300 group-hover:translate-x-2"
                />
              </motion.div>
            ))}
          </div>

          <div className="border-t border-white/10" />
        </div>
      </div>
    </section>
  );
}
