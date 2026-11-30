
import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Share Your Needs",
    description:
      "Every business is different. We start by understanding your business goals, investment plans and specific requirements.",
    points: [
      "Understand your business model",
      "Discuss investment requirements",
      "Identify your goals",
    ],
    image: "/share-needs.png",
    label: "PERSONALIZED APPROACH",
  },
  {
    number: "02",
    title: "Get Expert Advice",
    description:
      "Explore possible government schemes and financial support options based on your business profile and requirements.",
    points: [
      "Explore relevant schemes",
      "Understand possible benefits",
      "Get professional guidance",
    ],
    image: "/expert-advice.png",
    label: "EXPERT GUIDANCE",
  },
  {
    number: "03",
    title: "Complete the Process",
    description:
      "Understand the eligibility conditions, paperwork and application steps required for the schemes you may qualify for.",
    points: [
      "Review eligibility conditions",
      "Prepare required documents",
      "Understand application steps",
    ],
    image: "/documentation.png",
    label: "DOCUMENTATION SUPPORT",
  },
  {
    number: "04",
    title: "Move Forward",
    description:
      "Get clarity on the next steps and move ahead with better understanding of the application process.",
    points: [
      "Understand the next steps",
      "Navigate the application process",
      "Move ahead with confidence",
    ],
    image: "/move-forward.png",
    label: "YOUR NEXT STEP",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const index = Math.min(
      steps.length - 1,
      Math.floor(latest * steps.length)
    );

    setActiveStep(index);
  });

  const step = steps[activeStep];

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="how-it-works relative min-h-0 overflow-x-clip lg:min-h-[400vh]"
    >

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-24 top-10
        h-80 w-80 rounded-full border border-[#D4AF62]/10" />

      <div className="pointer-events-none absolute -right-10 top-24
        h-52 w-52 rounded-full border border-[#D4AF62]/10" />

      {/* Sticky Wrapper */}
      <div className="relative min-h-0 lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:items-center">

        <div className="relative mx-auto grid w-full max-w-[1450px]
          items-center gap-14 px-6! lg:grid-cols-[0.8fr_1.2fr]
          lg:gap-24 md:px-16!">

          {/* LEFT CONTENT */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >

              <div className="mb-6! flex items-center gap-3">
                <span className="h-px w-8 bg-[#D4AF62]" />

                <span className="text-[10px] font-semibold
                  tracking-[3px] text-[#D4AF62]">
                  HOW IT WORKS
                </span>
              </div>

              <h2 className="font-serif text-4xl leading-[1.1]
                sm:text-5xl lg:text-[54px]">
                Four steps.
                <br />
                <span className="text-[#D4AF62]">
                  One clear path.
                </span>
              </h2>

              <p className="mt-6! max-w-[340px] text-sm
                leading-7 text-[#B8C7D0]">
                Getting started shouldn't feel complicated.
                We make the process more approachable by
                keeping each step clear.
              </p>

              {/* Progress */}
              <div className="mt-10! flex items-center gap-3">
                {steps.map((item, index) => (
                  <div
                    key={item.number}
                    className={`h-1.5 rounded-full transition-all duration-700
                      ${
                        activeStep === index
                          ? "w-12 bg-[#D4AF62]"
                          : "w-5 bg-white/20"
                      }`}
                  />
                ))}
              </div>

              <p className="mt-4! text-xs tracking-widest text-gray-400">
                STEP {step.number} OF 04
              </p>

              <a href="#contact" className="contact-btn group">
                Start a Conversation
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300
                    group-hover:translate-x-1"
                />
              </a>

            </motion.div>
          </div>


          {/* RIGHT CONTENT */}
          <div className="relative">
             {/* MOBILE - ALL STEPS */}
  <div className="flex flex-col gap-4 lg:hidden">

    {steps.map((item, index) => (
      <motion.div
        key={item.number}
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.8,
          delay: 0.1,
          ease: "easeOut",
        }}
        className="flex items-center gap-4 overflow-hidden
          rounded-2xl border border-white/10
          bg-white/[0.04] p-4!"
      >

        {/* IMAGE */}
        <div className="flex h-24 w-24 shrink-0 items-center
          justify-center rounded-xl bg-[#D4AF62]/10">

          <img
            src={item.image}
            alt={item.title}
            className="h-20 w-20 object-contain"
          />

        </div>

        {/* CONTENT */}
        <div className="min-w-0 flex-1">

          <span className="text-[10px] tracking-widest
            text-[#D4AF62]">
            STEP {item.number}
          </span>

          <h3 className="mt-1! font-serif text-base
            text-white">
            {item.title}
          </h3>

          <p className="mt-2! text-xs leading-5
            text-[#AABBC6]">
            {item.description}
          </p>

          <div className="mt-2! flex flex-wrap gap-2">
            {item.points.map((point) => (
              <span
                key={point}
                className="rounded-full border border-[#D4AF62]/20
                  px-2! py-1! text-[9px] text-[#D4AF62]"
              >
                {point}
              </span>
            ))}
          </div>

        </div>

      </motion.div>
    ))}

  </div>

  {/* DESKTOP - ONE STEP AT A TIME */}
  <div className="hidden lg:block">


            <AnimatePresence mode="wait">

              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: 60, filter: "blur(10px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -40, filter: "blur(8px)" }}
                transition={{
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative overflow-hidden rounded-3xl
                  border border-white/10 bg-white/[0.04]
                  backdrop-blur-xl"
              >

                {/* Top Label */}
                <div className="flex items-center justify-between
                  border-b border-white/10 px-6! py-4!">

                  <span className="text-[10px] tracking-[3px]
                    text-[#D4AF62] font-semibold">
                    {step.label}
                  </span>

                  <span className="font-serif text-2xl
                    text-[#D4AF62]/40">
                    {step.number}
                  </span>

                </div>


                {/* Image Area */}
                <div className="relative flex min-h-[260px]
                  items-center justify-center overflow-hidden
                  bg-gradient-to-br from-[#C9A45C]/10
                  via-transparent to-[#16324A]/40 sm:min-h-[320px]">

                  {/* Background glow */}
                  <div className="absolute h-100 w-100 rounded-full
                    bg-[#D4AF62]/10 blur-[90px]" />

                  {/* Decorative Rings */}
                  <div className="absolute h-100 w-100 rounded-full
                    border border-[#D4AF62]/10" />

                  <div className="absolute h-48 w-48 rounded-full
                    border border-[#D4AF62]/10" />

                  {/* Step Image */}
                  <motion.img
                    key={step.image}
                    src={step.image}
                    alt={step.title}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="relative z-10 h-56 w-56
                      object-cover sm:h-70 sm:w-70 rounded-full shadow-2xl shadow-white"
                  />

                  {/* Floating Number */}
                  <div className="absolute bottom-5 left-5
                    rounded-xl border border-[#D4AF62]/20
                    bg-[#071629]/80 px-4! py-3!
                    backdrop-blur-lg">

                    <span className="text-xs tracking-widest
                      text-[#D4AF62]">
                      JOURNEY {step.number}
                    </span>

                  </div>

                </div>


                {/* Content */}
                <div className="px-6! py-8! sm:px-8!">

                  <h3 className="font-serif text-2xl text-white
                    sm:text-3xl">
                    {step.title}
                  </h3>

                  <p className="mt-4! max-w-xl text-sm
                    leading-7 text-[#AABBC6]">
                    {step.description}
                  </p>

                  {/* Points */}
                  <div className="mt-6! grid gap-4 sm:grid-cols-3">

                    {step.points.map((point, index) => (
                      <motion.div
                        key={point}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.5,
                          delay: 0.2 + index * 0.10,
                        }}
                        className="flex items-center gap-3"
                      >

                        <CheckCircle2
                          size={17}
                          className="shrink-0 text-[#D4AF62]"
                        />

                        <span className="text-xs leading-6
                          text-gray-300">
                          {point}
                        </span>

                      </motion.div>
                    ))}

                  </div>

                </div>

                {/* Bottom Progress Line */}
                <motion.div
                  key={`line-${step.number}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1 }}
                  className="h-[2px] origin-left
                    bg-gradient-to-r from-[#D4AF62]
                    to-transparent"
                />

              </motion.div>

            </AnimatePresence>
  </div>
          </div>

        </div>
      </div>
    </section>
  );
}
