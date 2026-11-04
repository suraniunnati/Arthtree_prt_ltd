
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "The team explained every step clearly and made the process feel much easier.",
    name: "Priya Sharma",
    role: "Satisfied Client",
    initials: "PS",
  },
  {
    quote:
      "Professional guidance, helpful communication and a smooth experience.",
    name: "Rahul Patel",
    role: "Business Client",
    initials: "RP",
  },
  {
    quote:
      "The guidance was clear and the support helped me understand my options.",
    name: "Amit Shah",
    role: "Satisfied Client",
    initials: "AS",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const previous = () => {
    setActive((current) =>
      (current - 1 + testimonials.length) % testimonials.length
    );
  };

  const next = () => {
    setActive((current) => (current + 1) % testimonials.length);
  };

  const visibleTestimonials = [
    testimonials[active],
    testimonials[(active + 1) % testimonials.length],
  ];

  return (
    <section
      id="testimonials"
      className="testimonials"
    >
      <div className="mx-auto grid max-w-[1450px] items-center gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">

        {/* Left heading */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-5! flex items-center gap-3">
            <span className="h-px w-8 bg-[#D4AF62]" />
            <span className="text-[10px] font-semibold tracking-[3px] text-[#B18B3E]">
              KIND WORDS
            </span>
          </div>

          <h2 className="font-serif text-4xl leading-tight text-[#102B43] sm:text-5xl">
            Trust built through
            <br />
            <span className="text-[#D4AF62]">every step.</span>
          </h2>

          <p className="mt-5! max-w-[300px] text-sm leading-7 text-[#84909A]">
            We value the people behind every financial goal. Your trust
            inspires us to deliver better support every day.
          </p>

          {/* Slider buttons */}
          <div className="mt-7! flex gap-2">
            <button
              onClick={previous}
              aria-label="Previous testimonials"
              className="flex h-10 w-10 items-center justify-center border border-[#D8CCB9] text-[#102B43] transition-all duration-300 hover:border-[#D4AF62] hover:bg-[#D4AF62]"
            >
              <ArrowLeft size={16} />
            </button>

            <button
              onClick={next}
              aria-label="Next testimonials"
              className="flex h-10 w-10 items-center justify-center border border-[#D8CCB9] text-[#102B43] transition-all duration-300 hover:border-[#D4AF62] hover:bg-[#D4AF62]"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {visibleTestimonials.map((testimonial, index) => (
            <AnimatePresence mode="wait" key={`${active}-${index}`}>
              <motion.article
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="flex min-h-[220px] flex-col justify-between bg-white p-6! shadow-[0_10px_30px_rgba(16,43,67,0.04)] sm:p-7"
              >
                <div>
                  <span className="font-serif text-4xl leading-none text-[#D4AF62]">
                    “
                  </span>

                  <p className="mt-2! font-serif text-lg leading-7 text-[#102B43]">
                    {testimonial.quote}
                  </p>
                </div>

                <div className="mt-7! flex items-center justify-between border-t border-[#EEEAE4] pt-5!">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#102B43] text-[10px] font-semibold text-[#D4AF62]">
                      {testimonial.initials}
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold text-[#102B43]">
                        {testimonial.name}
                      </h4>
                      <p className="mt-1! text-[10px] text-[#89939B]">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-0.5 text-[#D4AF62]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={10} fill="currentColor" />
                    ))}
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          ))}
        </div>
      </div>
    </section>
  );
}
