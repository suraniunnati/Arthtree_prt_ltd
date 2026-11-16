
import { ShieldCheck, ArrowRight,IndianRupee } from "lucide-react";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import ServiceGrid from "../components/ServiceGrid";

const coins = [
  { delay: 0, left: "5%", top: "75%", size: 48 },
  { delay: 1.5, left: "35%", top: "85%", size: 35 },
  { delay: 2.5, left: "65%", top: "70%", size: 42 },
  { delay: 1, left: "88%", top: "80%", size: 52 },
];

export default function Services() {
    return (
        <>
            <PageHero
                label="OUR SERVICES"
                title="Our Services"
                subtitle={"Expert Solutions for\nYour Financial Needs"}
                image="/services-bg.png"
            />

            <section className="bg-[#FAF6EE] p-10 md:p-16!">
                <div className="mx-auto">
                    <div className="mb-10! text-center">
                        <h2 className="font-serif text-3xl font-semibold text-[#071A2B]">
                            Comprehensive Financial Services
                        </h2>
                        <p className="mt-3! text-sm text-slate-600">
                            We offer a wide range of services to help you plan, grow and
                            secure your future.
                        </p>
                    </div>
                    <ServiceGrid />
                </div>
            </section>

            <section className="bg-[#071A2B] px-6! py-10! text-white md:px-16!">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">
                    <div>
                        <h2 className="font-serif text-2xl font-semibold text-[#E9C875]">
                            Need Financial Guidance?
                        </h2>
                        <p className="mt-2 text-sm text-white/75">
                            Our experts are here to help you make the right decision.
                        </p>
                    </div>
                    <a
                        href="/contact"
                        className="rounded-md bg-[#D4AF62] px-6 py-3 text-sm font-semibold text-[#071A2B] hover:bg-[#edcb7e]"
                    >
                        Get in Touch <ArrowRight className="ml-2 inline" size={16} />
                    </a>
                </div>
            </section>

            
        </>
    );
}
