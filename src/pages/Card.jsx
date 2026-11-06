
import { FileText, Users, ArrowRight } from "lucide-react";
import PageHero from "../components/PageHero";
import ServiceGrid from "../components/ServiceGrid";

export default function Cards() {
  return (
    <>
      <PageHero
  label="OUR CARDS"
  title="Our Service Cards"
  subtitle={"Choose the Right Solution\nfor Your Needs"}
  image="/cards-bg.png"
/>

      <section className="bg-[#FAF6EE] px-6 py-14 md:px-16">
        <div className="mx-auto max-w-7xl">
          <ServiceGrid />
        </div>
      </section>

      <section className="grid bg-[#071A2B] text-white md:grid-cols-2">
        <div className="flex min-h-56 items-center justify-center bg-gradient-to-br from-[#193D52] to-[#071A2B] p-8">
          <Users size={100} strokeWidth={1} className="text-[#D4AF62]" />
        </div>

        <div className="flex flex-col justify-center px-8 py-10 md:px-14">
          <h2 className="font-serif text-3xl font-semibold text-[#E9C875]">
            Let's Grow Together
          </h2>
          <p className="mt-3 text-sm text-white/80">
            Get in touch for personalised advice and solutions.
          </p>
          <a
            href="/contact"
            className="mt-5 w-fit rounded-md bg-[#D4AF62] px-5 py-3 text-sm font-semibold text-[#071A2B]"
          >
            Contact Us <ArrowRight className="ml-2 inline" size={16} />
          </a>
        </div>
      </section>
    </>
  );
}
