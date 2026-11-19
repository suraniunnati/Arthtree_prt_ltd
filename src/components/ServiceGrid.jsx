
import { Link } from "react-router-dom";
import {
  House,
  Calculator,
  ShieldCheck,
  ChartNoAxesCombined,
  BriefcaseBusiness,
  HandCoins,
  ArrowRight,
} from "lucide-react";

const services = [
  { title: "Loan Assistance", desc: "Get the right loan solution for your needs.", icon: House, link:"/Loans" },
  { title: "Taxation", desc: "Plan your taxes smartly and save more.", icon: Calculator, link:"/Taxation" },
  { title: "Insurance", desc: "Protect what matters most.", icon: ShieldCheck, link:"/Insurance" },
  { title: "Accounting", desc: "Keep your finances organised and compliant.", icon: ChartNoAxesCombined, link:"/Accounting" },
  { title: "Firm Registration", desc: "Start and register your business with ease.", icon: BriefcaseBusiness, link:"/FirmRegistration" },
  { title: "Subsidy Guidance", desc: "Get expert guidance on government subsidies.", icon: HandCoins, link:"/Subsidy" },
];

export default function ServiceGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 ">
      {services.map(({ title, desc, icon: Icon, link }) => (
        <article
          key={title}
          className="group rounded-xl border border-[#EDE5D8] bg-white p-6! shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
        >
          <div className="mb-4! flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4AF62]/15 text-[#B68B35] transition group-hover:bg-[#D4AF62]">
            <Icon size={25} />
          </div>

          <h3 className="font-serif text-xl font-semibold text-[#071A2B]">
            {title}
          </h3>

          <p className="mt-2! text-sm leading-6 text-slate-600">{desc}</p>

          <a
            href={link}
            className="mt-4! inline-flex items-center gap-2 text-sm font-semibold text-[#B68B35]"
          >
            Explore <ArrowRight size={16} />
          </a>
        </article>
      ))}
    </div>
  );
}
