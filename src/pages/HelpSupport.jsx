
import { useState } from "react";
import { Headset, Plus, Minus, ArrowRight } from "lucide-react";
import PageHero from "../components/PageHero";

const faqs = [
  {
    q: "What services do you offer?",
    a: "We offer loan assistance, taxation, insurance, accounting, firm registration and subsidy guidance.",
  },
  {
    q: "How can I apply for a loan?",
    a: "Contact our team with your requirements. We will guide you through the available loan options and application process.",
  },
  {
    q: "What documents are required?",
    a: "Documents depend on the service you need. Our team will share the relevant checklist after understanding your requirements.",
  },
  {
    q: "How can I contact your team?",
    a: "You can call us at +91 7990584650 or email s.dholakiya@gmail.co.in",
  },
];

export default function HelpSupport() {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <>
      <PageHero
  label="HELP & SUPPORT"
  title="Help & Support"
  subtitle={"Find answers to your questions\nand get the support you need."}
  image="/help&support-bg.png"
/>

      <section className="bg-[#FAF6EE] px-6! py-14! md:px-16!">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.7fr_0.8fr]">
          <div>
            <h2 className="mb-6! font-serif text-3xl font-semibold text-[#071A2B]">
              Frequently Asked Questions
            </h2>

            <div className="space-y-3!">
              {faqs.map((faq, index) => (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-lg border border-[#EDE5D8] bg-white shadow-sm"
                >
                  <button
                    onClick={() =>
                      setActiveFaq(activeFaq === index ? -1 : index)
                    }
                    className="flex w-full items-center justify-between gap-4 px-5! py-4! text-left text-sm font-medium text-[#071A2B]"
                  >
                    <span>
                      {index + 1}. {faq.q}
                    </span>
                    {activeFaq === index ? (
                      <Minus size={18} />
                    ) : (
                      <Plus size={18} />
                    )}
                  </button>

                  {activeFaq === index && (
                    <p className="border-t border-[#F0E9DE] px-5! py-4! text-sm leading-6 text-slate-600">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl bg-[#F6EBD5] p-8! text-center shadow-sm">
            <Headset size={45} className="text-[#071A2B]" />
            <h3 className="mt-5! font-serif text-2xl font-semibold text-[#071A2B]">
              Need More Help?
            </h3>
            <p className="mt-3! text-sm leading-6 text-slate-600">
              Our support team is always here to assist you.
            </p>
            <a
              href="/contact"
              className="mt-6! rounded-md bg-[#D4AF62] px-6! py-3! text-sm font-semibold text-[#071A2B]"
            >
              Contact Us <ArrowRight className="ml-2 inline" size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
