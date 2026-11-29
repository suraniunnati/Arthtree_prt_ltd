
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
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
    desc: "Explore suitable lending options with clear guidance at every step.",
    icon: HandCoins,
    image: "/loan.jpg",
    link: "/loans",
  },
  {
    number: "02",
    title: "Taxation",
    desc: "Practical tax planning, filing support and compliance guidance.",
    icon: Calculator,
    image: "/taxation.jpg",
    link: "/taxation",
  },
  {
    number: "03",
    title: "Insurance",
    desc: "Understand protection options for your family, assets and business.",
    icon: ShieldCheck,
    image: "/Insurance.jpg",
    link: "/insurance",
  },
  {
    number: "04",
    title: "Accounting",
    desc: "Organised books, useful reports and dependable accounting support.",
    icon: Receipt,
    image: "/Accounting.jpg",
    link: "/accounting",
  },
  {
    number: "05",
    title: "Firm Registration",
    desc: "Guidance through business setup and registration formalities.",
    icon: FileText,
    image: "/registration.jpg",
    link: "/firmRegistration",
  },
  {
    number: "06",
    title: "Subsidy Guidance",
    desc: "Learn about relevant subsidy schemes and application requirements.",
    icon: Landmark,
    image: "/subsidy.jpg",
    link: "/subsidy",
  },
];

export default function ServiceGrid() {
  return (
    <section className="relative overflow-hidden bg-[#F5EFE4] px-6! py-20! md:px-16!">

      <div className="relative z-10 mx-auto">

        {/* Heading */}
        <div className="mb-12! flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <p className="flex items-center gap-3 text-xs font-bold tracking-[0.25em] text-[#B18B3E]">
              <span className="h-[2px] w-10 bg-[#B18B3E]" />
              WHAT WE DO
            </p>

            <h2 className="mt-3! font-serif text-4xl font-medium text-[#071A2B] md:text-5xl">
              Solutions for your{" "}
              <span className="text-[#D4AF62]">next step.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-8 text-slate-500">
            One trusted place for essential financial and business support
            — with clear guidance and a process built around you.
          </p>

        </div>

        {/* Service Cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
              >
                <Link to={service.link} className="block h-full">

                  <motion.div
                    whileHover={{ y: -7 }}
                    transition={{ duration: 0.3 }}
                    className="service-card group relative flex min-h-[235px] flex-col overflow-hidden border border-[#E7DCC9] p-7! transition-colors duration-300 hover:border-[#D4AF62]"
                  >

                    {/* Background Image */}
                    <motion.img
                      src={service.image}
                      alt={service.title}
                      className="pointer-events-none absolute -bottom-4 -right-4 z-0 h-30! w-30! object-cover rounded-2xl opacity-[0.70]  transition-all duration-500 group-hover:scale-150 group-hover:opacity-35 md:h-44 md:w-44 "
                    />

                    {/* Card Content */}
                    <div className="relative z-10 flex items-center justify-between">

                      <div className="flex h-12 w-12 items-center justify-center bg-[#F7F0E2] text-[#B18B3E] transition-all duration-300 group-hover:bg-[#D4AF62] group-hover:text-[#071A2B]">
                        <Icon size={23} strokeWidth={1.7} />
                      </div>

                      <span className="text-sm font-medium text-[#B18B3E]">
                        {service.number}
                      </span>

                    </div>

                    <div className="relative z-10 mt-5! max-w-[85%]">

                      <h3 className="font-serif text-2xl font-medium text-[#071A2B] transition-colors duration-300 group-hover:text-[#B18B3E]">
                        {service.title}
                      </h3>

                      <p className="mt-2! text-sm leading-7 text-slate-500">
                        {service.desc}
                      </p>

                      <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#B18B3E] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                        Explore service
                        <ArrowRight size={16} />
                      </div>

                    </div>

                    {/* Bottom Corner Decoration */}
                    <div className="absolute -bottom-9 -right-9 h-20 w-20 rounded-full bg-[#F5EFE4] transition-all duration-500 group-hover:scale-125" />

                  </motion.div>

                </Link>
              </motion.div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-9! flex flex-col justify-between gap-4 border-t border-[#E4D9C7] pt-6 sm:flex-row sm:items-center">

          <p className="text-sm text-slate-500">
            Not sure where to start? We'll help you find the right direction.
          </p>

          <Link
            to="/contact"
            className="flex items-center gap-2 text-sm font-semibold text-[#B18B3E] transition-all hover:gap-4"
          >
            Talk to an advisor
            <ArrowRight size={17} />
          </Link>

        </div>

      </div>
    </section>
  );
}
