
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

import {
  HandCoins,
  Calculator,
  ShieldCheck,
  Receipt,
  FileText,
  Landmark,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Loan Assistance",
    description:
      "Explore suitable lending options with clear guidance at every step.",
    icon: HandCoins,
    image: "/loan.jpg",
    link: "/loans",
  },
  {
    number: "02",
    title: "Taxation",
    description:
      "Practical tax planning, filing support and compliance guidance.",
    icon: Calculator,
    image: "/taxation.jpg",
    link: "/taxation",
  },
  {
    number: "03",
    title: "Insurance",
    description:
      "Understand protection options for your family, assets and business.",
    icon: ShieldCheck,
    image: "/Insurance.jpg",
    link: "/insurance",
  },
  {
    number: "04",
    title: "Accounting",
    description:
      "Organised books, useful reports and dependable accounting support.",
    icon: Receipt,
    image: "/Accounting.jpg",
    link: "/accounting",
  },
  {
    number: "05",
    title: "Firm Registration",
    description:
      "Guidance through business setup and registration formalities.",
    icon: FileText,
    image: "/registration.jpg",
    link: "/FirmRegistration",
  },
  {
    number: "06",
    title: "Subsidy Guidance",
    description:
      "Learn about relevant subsidy schemes and application requirements.",
    icon: Landmark,
    image: "/subsidy.jpg",
    link: "/subsidy",
  },
];

export default function Solutions() {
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
    <section
      id="services"
      className="solution relative overflow-hidden"
    >

      {/* Background Image */}
      <img
        src="/solutoin-bg.png"
        alt="Financial Solutions"
        className="solution-bg h-full w-full hidden md:block"
      />

      {/* Decorative background */}
      <div className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full border border-[#D4AF62]/10" />

      <div className="relative mx-auto max-w-[1450px]">

        {/* Section heading */}
        <div className="mb-10! flex flex-col justify-between gap-6 md:flex-row md:items-end lg:mb-12">

          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#D4AF62]" />

              <span className="text-[10px] font-semibold tracking-[3px] text-[#B18B3E]">
                WHAT WE DO
              </span>
            </div>

            <h2 className="font-serif text-3xl leading-tight text-[#102B43] sm:text-4xl lg:text-[46px]">
              Solutions for your{" "}
              <span className="text-[#D4AF62]">
                next step.
              </span>
            </h2>
          </div>

          <p className="max-w-[390px] text-sm leading-7 text-[#78818A]">
            One trusted place for essential financial and business support —
            with clear guidance and a process built around you.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:mx-10!">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.a
                href={service.link}
                key={service.number}

                // LAPTOP: Original card hover
                whileHover={!isMobile ? { y: -5 } : undefined}

                // MOBILE: Scroll animation
                initial={
                  isMobile
                    ? { opacity: 0, y: 30 }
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

                transition={{
                  duration: 0.6,
                  ease: "easeOut",
                }}

                className="group relative min-h-[172px] overflow-hidden border border-[#EAE2D7] bg-white p-6! transition-all duration-500 hover:-translate-y-1 hover:border-[#D4AF62]/60 hover:shadow-[0_15px_35px_rgba(16,43,67,0.08)]"
              >

                {/* Corner decoration */}
                <div className="absolute -bottom-10 -right-10 h-20 w-20 rounded-full bg-[#F5EFE5] transition-all duration-500 group-hover:scale-[1.8] group-hover:bg-[#D4AF62]/10" />

                {/* Image */}
                <div className="shadow-xl relative z-0 mb-4! h-40 overflow-hidden rounded-2xl text-center">

                  <motion.img
                    src={service.image}
                    alt={service.title}

                    // MOBILE: Image animation on scroll
                    initial={
                      isMobile
                        ? { scale: 1, opacity: 0.65 }
                        : false
                    }

                    whileInView={
                      isMobile
                        ? { scale: 1.15, opacity: 0.55 }
                        : undefined
                    }

                    viewport={
                      isMobile
                        ? { once: false, amount: 0.6 }
                        : undefined
                    }

                    // LAPTOP: Original image hover effect
                    whileHover={
                      !isMobile
                        ? { scale: 1.25, opacity: 0.55 }
                        : undefined
                    }

                    transition={{
                      duration: 0.7,
                      ease: "easeOut",
                    }}

                    className={`pointer-events-none z-0 h-full w-full object-cover transition-all duration-500 ${
                      !isMobile
                        ? "group-hover:scale-125 group-hover:opacity-55"
                        : ""
                    }`}
                  />

                </div>

                <div className="relative z-10">

                  <div className="mb-5 flex items-center justify-between">

                    <div className="flex h-10 w-10 items-center justify-center bg-[#F7F0E1] text-[#B18B3E] transition-colors duration-300 group-hover:bg-[#D4AF62] group-hover:text-[#071A35]">
                      <Icon size={19} strokeWidth={1.5} />
                    </div>

                    <span className="text-[12px] font-medium tracking-wider text-[#C49A49]">
                      {service.number}
                    </span>

                  </div>

                  <h3 className="mt-3! font-serif text-xl text-[#102B43] transition-colors duration-300 group-hover:text-[#B18B3E]">
                    {service.title}
                  </h3>

                  <p className="max-w-[290px] text-xs leading-6 text-[#84909A]">
                    {service.description}
                  </p>

                  <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#B18B3E] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                    Explore service
                    <ArrowRight size={14} />
                  </div>

                </div>

              </motion.a>
            );
          })}

        </div>

        {/* Bottom text */}
        <div className="mt-8! flex flex-col justify-between gap-4 border-t border-[#E6DED2] pt-6 sm:flex-row sm:items-center">

          <p className="text-xs text-[#87919A]">
            Not sure where to start? We'll help you find the right direction.
          </p>

          <a
            href="#contact"
            className="group flex items-center gap-2 text-xs font-semibold text-[#A77D2D] transition-colors hover:text-[#071A35]"
          >
            Talk to an advisor

            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

        </div>

      </div>
    </section>
  );
}
