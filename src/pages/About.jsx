
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

import {
  Eye,
  Target,
  Gem,
  HandCoins,
  FileCheck,
  Users,
  Landmark,
} from "lucide-react";

import PageHero from "../components/PageHero";

const values = [
  {
    title: "Our Vision",
    desc: "To be a trusted financial partner for every individual and business.",
    icon: Eye,
  },
  {
    title: "Our Mission",
    desc: "To provide innovative and reliable financial solutions.",
    icon: Target,
  },
  {
    title: "Our Values",
    desc: "Integrity, excellence and a client-centric approach.",
    icon: Gem,
  },
];

const stats = [
  {
    id: 1,
    value: 50,
    prefix: "₹",
    suffix: " Cr+",
    title: "Loan Amount",
    description: "Financial assistance for your goals",
    icon: HandCoins,
  },
  {
    id: 2,
    value: 25,
    prefix: "₹",
    suffix: " Cr+",
    title: "Loans Disbursed",
    description: "Supporting financial growth",
    icon: FileCheck,
  },
  {
    id: 3,
    value: 1000,
    prefix: "",
    suffix: "+",
    title: "Happy Clients",
    description: "Building trusted relationships",
    icon: Users,
  },
  {
    id: 4,
    value: 500,
    prefix: "",
    suffix: "+",
    title: "Successful Loans",
    description: "Helping customers achieve their goals",
    icon: Landmark,
  },
];

// Animation variants
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

// Animated Counter
function Counter({ value, prefix, suffix, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let current = 0;
    const duration = 2000;
    const intervalTime = 20;

    const step = Math.max(
      1,
      Math.ceil(value / (duration / intervalTime))
    );

    const timer = setInterval(() => {
      current = Math.min(current + step, value);

      setCount(current);

      if (current >= value) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [start, value]);

  return (
    <>
      {prefix}
      {count.toLocaleString("en-IN")}
      {suffix}
    </>
  );
}

// Statistics Section
function AboutStats() {
  const [visible, setVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const sectionRef = useRef(null);

  // Detect mobile screen
  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(
        window.matchMedia("(max-width: 767px)").matches
      );
    };

    checkScreen();

    window.addEventListener("resize", checkScreen);

    return () => {
      window.removeEventListener("resize", checkScreen);
    };
  }, []);

  // Start counter when section enters viewport
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.25,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="about-stats-section relative overflow-hidden bg-[#071A2B] px-5! py-20!"
    >

      {/* Background Decoration */}
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#D4AF62]/10" />

      <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full border border-[#D4AF62]/10" />

      <div className="relative z-10 mx-auto">

        {/* Heading */}
        <div className="mb-12! text-center">

          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF62]">
            OUR ACHIEVEMENTS
          </p>

          <h2 className="mt-4! font-serif text-3xl font-semibold text-white md:text-4xl">
            Our Success in Numbers
          </h2>

          <p className="mx-auto mt-4! text-sm leading-7 text-slate-300">
            Our commitment to excellence is reflected in the trust
            and success of the people we serve.
          </p>

        </div>

        {/* Counter Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{
            once: !isMobile,
            amount: 0.15,
          }}
          className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 md:p-5! md:mx-10!"
        >

          {stats.map(
            ({ id, value, prefix, suffix, title, description, icon: Icon }, index) => (
              <motion.div
                key={id}
                variants={item}

                // Laptop hover effect
                whileHover={
                  !isMobile
                    ? { y: -8 }
                    : undefined
                }

                // Mobile scroll animation
                initial={
                  isMobile
                    ? { opacity: 0, y: 35 }
                    : undefined
                }

                whileInView={
                  isMobile
                    ? { opacity: 1, y: 0 }
                    : undefined
                }

                viewport={
                  isMobile
                    ? { once: false, amount: 0.35 }
                    : undefined
                }

                style={{
                  transitionDelay: `${index * 100}ms`,
                }}

                className="group relative overflow-hidden rounded-2xl border border-[#D4AF62]/20 bg-white/5 p-5! text-center backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#d4b062ab] hover:bg-white/10"
              >

                {/* Icon */}
                <div className="mx-auto mb-5! flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4AF62]/10 text-[#D4AF62] transition duration-500 group-hover:bg-[#D4AF62] group-hover:text-[#071A2B]">
                  <Icon size={27} />
                </div>

                {/* Counter */}
                <h3 className="font-serif text-4xl font-bold text-[#D4AF62] md:text-5xl">
                  <Counter
                    value={value}
                    prefix={prefix}
                    suffix={suffix}
                    start={visible}
                  />
                </h3>

                <h4 className="mt-4! text-lg font-semibold text-white">
                  {title}
                </h4>

                <p className="mt-2! text-sm leading-6 text-slate-400">
                  {description}
                </p>

                {/* Bottom Line */}
                <div className="absolute bottom-0 left-1/2 h-[2px] w-10 -translate-x-1/2 rounded-full bg-[#D4AF62] transition-all duration-500 group-hover:w-30" />

              </motion.div>
            )
          )}

        </motion.div>
      </div>
    </section>
  );
}

// About Page
export default function About() {
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile screen
  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(
        window.matchMedia("(max-width: 767px)").matches
      );
    };

    checkScreen();

    window.addEventListener("resize", checkScreen);

    return () => {
      window.removeEventListener("resize", checkScreen);
    };
  }, []);

  return (
    <>

      {/* HERO SECTION */}
      <PageHero
        label="ABOUT US"
        title="About Us"
        subtitle={"Your Trusted Financial\nGrowth Partner"}
        image="/about-bg.png"
      />

      {/* WHO WE ARE */}
      <section className="about-frist bg-[#FAF6EE] px-6! py-14! md:px-16!">

        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">

          <motion.div
            initial={
              isMobile
                ? { opacity: 0, y: 35 }
                : false
            }
            whileInView={
              isMobile
                ? { opacity: 1, y: 0 }
                : undefined
            }
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
            className="about-frist-1 flex min-h-[500px] items-center justify-center rounded-xl bg-gradient-to-br from-[#E7D9BC] to-[#F8F1E5] p-8!"
          >
          </motion.div>

          <motion.div
            initial={
              isMobile
                ? { opacity: 0, y: 35 }
                : false
            }
            whileInView={
              isMobile
                ? { opacity: 1, y: 0 }
                : undefined
            }
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 0.7,
              delay: 0.15,
              ease: "easeOut",
            }}
          >

            <p className="text-xs font-bold tracking-[0.2em] text-[#B68B35]">
              WHO WE ARE
            </p>

            <h2 className="mt-3! font-serif text-3xl font-semibold text-[#071A2B]">
              Who We Are?
            </h2>
            <p className="mt-5! text-lg font-medium text-[#071A2B]">
              Building Financial Confidence. Creating Lasting Value.
            </p>
            <p className="mt-3! text-sm leading-7 text-slate-600">
              <p>
                At Arthtree Financial Solutions, we believe that every financial journey deserves the right guidance, a clear strategy, and a trusted partner. Founded by <b>CA Sanjay Dholakiya</b>, Arthtree was established with a vision to simplify financial complexities and empower individuals, entrepreneurs, and businesses to make smarter financial decisions.
              </p>
              <p>
                With a strong foundation in financial knowledge and professional expertise, we provide comprehensive solutions across financial consulting, taxation, accounting, insurance, business registration, loans, and financial planning.
              </p>
              <p>
                Under the leadership and vision of <b>CA Sanjay Dholakiya</b>, our approach goes beyond providing financial services. We focus on understanding each client's unique needs, delivering personalised solutions, maintaining complete transparency, and building relationships based on trust and reliability.
              </p>
              <p>
                We understand that every individual and business has different financial goals. That's why we combine professional expertise with practical strategies to help our clients overcome financial challenges, explore new opportunities, and achieve sustainable growth.
              </p>
              <p>
                At Arthtree, our commitment is simple — to make financial decisions easier, business operations smoother, and financial futures stronger.
              </p>
            </p>
            <p className="mt-3! text-sm font-bold text-[#071A2B]">
              Arthtree Financial Solutions – Your Trusted Partner for Financial Growth and Success.
            </p>

          </motion.div>

        </div>
      </section>

      {/* SUCCESS COUNTER SECTION */}
      <AboutStats />

      {/* VISION MISSION VALUES */}
      <section className="about-second">

        <div className="mx-auto max-w-7xl text-center">

          <motion.div
            initial={
              isMobile
                ? { opacity: 0, y: 30 }
                : false
            }
            whileInView={
              isMobile
                ? { opacity: 1, y: 0 }
                : undefined
            }
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{ duration: 0.7 }}
          >

            <p className="text-xs font-bold tracking-[0.2em] text-[#B68B35]">
              OUR VISION & MISSION
            </p>

            <h2 className="mt-3! font-serif text-3xl font-semibold text-[#071A2B]">
              Building a Stronger Financial Future
            </h2>

          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{
              once: !isMobile,
              amount: 0.2,
            }}
            className="mt-9! grid gap-5 md:grid-cols-3"
          >

            {values.map(({ title, desc, icon: Icon }) => (
              <motion.div
                key={title}
                variants={item}

                // Laptop hover effect
                whileHover={
                  !isMobile
                    ? { y: -8 }
                    : undefined
                }

                // Mobile scroll animation
                initial={
                  isMobile
                    ? { opacity: 0, y: 35 }
                    : undefined
                }

                whileInView={
                  isMobile
                    ? { opacity: 1, y: 0 }
                    : undefined
                }

                viewport={
                  isMobile
                    ? { once: false, amount: 0.35 }
                    : undefined
                }

                className="about-second-boxs"
              >

                <Icon
                  size={34}
                  className="mx-auto text-[#C49A43]"
                />

                <h3 className="mt-4 font-serif text-xl font-semibold text-[#071A2B]">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {desc}
                </p>

              </motion.div>
            ))}

          </motion.div>

        </div>
      </section>

    </>
  );
}
