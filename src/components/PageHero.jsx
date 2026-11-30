
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function PageHero({
  label,
  title,
  subtitle,
  image,
}) {
  return (
    <section className="relative isolate flex min-h-[520px] items-center overflow-hidden bg-[#061727] px-6! py-16! md:px-16! lg:px-24!">

      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#071B2D] via-[#0A2033] to-[#030D19]" />

      {/* Golden Gradient Glow */}
      <div className="absolute -right-20 top-10 -z-10 h-[450px] w-[450px] rounded-full bg-[#D4AF62]/10 blur-[130px] " />

      <div className="absolute -bottom-40 -left-20 -z-10 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[120px]" />


      {/* Decorative Rings */}
      <div className="absolute -right-40 -top-52 -z-10 h-[650px] w-[650px] rounded-full border border-[#D4AF62]/15" />


      <div className="absolute -right-20 -top-28 -z-10 h-[480px] w-[480px] rounded-full border border-[#D4AF62]/20" />

      <div className="absolute right-20 top-10 -z-10 h-[300px] w-[300px] rounded-full border border-dashed border-[#D4AF62]/20 animate-[spin_60s_linear_infinite]" />

      {/* Decorative Light */}
      <motion.div
        animate={{
          opacity: [0.2, 0.7, 0.2],
          scale: [0.8, 1.2, 0.8],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="absolute right-[25%] top-[20%] h-3 w-3 rounded-full bg-[#F3CF7A] shadow-[0_0_25px_8px_rgba(212,175,98,0.4)]"
      />

      {/* Main Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 md:grid-cols-2">

        {/* LEFT CONTENT */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          className="relative z-20 text-center md:text-left xl:ml-50! lg:p-10! xl:p-0!"
        >

          {/* Label */}
          <div className="mb-4! mt-10! flex items-center justify-center gap-3 md:justify-start">
            <span className="h-[2px] w-10 bg-[#D4AF62]" />

            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#D4AF62]">
              {label}
            </p>

            <span className="h-[2px] w-10 bg-[#D4AF62] md:hidden" />
          </div>

          {/* Heading */}
          <h1 className="whitespace-pre-line font-serif text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-5xl xl:text-6xl">
            {title}
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-6! text-sm leading-7 text-slate-300 sm:text-base md:mx-0 md:text-lg">
            {subtitle}
          </p>

          {/* Button */}
          <motion.button
            whileHover={{
              scale: 1.05,
              backgroundColor: "#F3CF7A",
            }}
            whileTap={{ scale: 0.95 }}
            className="group mt-9! inline-flex items-center gap-5 rounded-full border border-[#E4BD68] bg-gradient-to-r from-[#D4AF62] to-[#F1D28A] px-7! py-3.5! font-semibold text-[#071727] shadow-[0_8px_30px_rgba(212,175,98,0.15)] transition-all duration-300"
          >
            Get Started

            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#071727] text-[#E4BD68] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={19} />
            </span>
          </motion.button>    
         
        </motion.div>

        {/* RIGHT IMAGE */}
        {image && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 1.2,
              ease: "easeOut",
            }}
            className="relative flex min-h-[300px] items-center justify-center md:min-h-[420px]"
          >

            {/* Image Background Circle */}
            <div className="absolute h-[260px] w-[260px] rounded-full border border-[#D4AF62]/20 bg-[#D4AF62]/5 shadow-[0_0_100px_rgba(212,175,98,0.12)] sm:h-[340px] sm:w-[340px] md:h-[400px] md:w-[400px]" />

            {/* Rotating Outer Ring */}
            <div className="absolute h-[300px] w-[300px] rounded-full border border-dashed border-[#D4AF62]/30 animate-[spin_35s_linear_infinite] sm:h-[390px] sm:w-[390px] md:h-[460px] md:w-[460px]" />

            {/* Floating Image */}
            {image && (
  <motion.div
    initial={{ opacity: 0, scale: 0.8, y: 40 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{
      duration: 1.2,
      ease: "easeOut",
    }}
    className="relative flex min-h-[300px] items-center justify-center md:min-h-[420px]"
  >
    {/* Golden Glow */}
    <div className="absolute h-72 w-72 rounded-full bg-[#D4AF62]/20 blur-[100px]" />

    {/* Animated Video */}
    <motion.img
      src={image}
      autoPlay
      loop
      muted
      playsInline
      animate={{
        y: [0, -12, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="relative z-10 h-[300px] w-full object-contain md:h-[370px]"
    />
  </motion.div>
)}

            {/* Floating Gold Dots */}
            <span className="absolute right-[15%] top-[15%] h-3 w-3 rounded-full bg-[#E4BD68] shadow-[0_0_20px_5px_rgba(228,189,104,0.5)] animate-pulse" />

            <span className="absolute bottom-[18%] left-[10%] h-2 w-2 rounded-full bg-[#E4BD68] shadow-[0_0_15px_4px_rgba(228,189,104,0.4)] animate-ping" />

          </motion.div>
        )}

      </div>

      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#D4AF62]/70 to-transparent" />

    </section>
  );
}
