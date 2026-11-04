
import { motion } from "framer-motion";
import {
  Users,
  HeartHandshake,
  BadgeCheck,
  Target,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Experienced Team",
    description:
      "Professional guidance with attention to your needs.",
  },
  {
    icon: HeartHandshake,
    title: "Transparent Process",
    description:
      "Clear communication and no confusing steps.",
  },
  {
    icon: BadgeCheck,
    title: "Complete Support",
    description:
      "Support from the first conversation to the next step.",
  },
  {
    icon: Target,
    title: "Client Focused",
    description:
      "Solutions shaped around your goals and priorities.",
  },
];

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function WhyChoose() {
  return (
    <section
      id="why-choose"
      className="why-choose "
    >
      <div className="mx-auto max-w-[1450px]">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <div className="mb-5! flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#D4AF62]" />
            <span className="text-[10px] font-semibold tracking-[3px] text-[#B18B3E]">
              THE ARTHTREE DIFFERENCE
            </span>
            <span className="h-px w-8 bg-[#D4AF62]" />
          </div>

          <h2 className="font-serif text-3xl text-[#102B43] sm:text-4xl lg:text-[46px]">
            Why choose <span className="text-[#D4AF62]">Arthtree?</span>
          </h2>

          <p className="mt-4! text-sm text-[#89939B]">
            Built on trust. Guided by clarity. Focused on your goals.
          </p>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 border border-[#EEEAE4] sm:grid-cols-2 lg:grid-cols-4 mt-4!"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                variants={item}
                className="group why-choose-group"
              >
                <div className="part">
                  <Icon size={20} strokeWidth={1.5} />
                </div>

                <h3 className="font-serif text-lg text-[#102B43]">
                  {feature.title}
                </h3>

                <p className="mt-3 max-w-[220px] text-xs leading-6 text-[#89939B]">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
