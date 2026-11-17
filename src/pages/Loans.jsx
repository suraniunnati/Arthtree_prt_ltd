
import { motion } from "framer-motion";
import { X, FileText } from "lucide-react";

import { useState } from "react";
import {
  UserRound,
  House,
  BriefcaseBusiness,
  GraduationCap,
  Car,
  Coins,
  Building2,
  Wallet,
  Factory,
  Bike,
  Truck,
  ArrowUpRight,
  IndianRupee,
  CheckCircle2,
} from "lucide-react";


const loans = [
  {
    title: "Personal Loan",
    desc: "Smart financing with repayment on your terms.",
    icon: UserRound,
    tag: "Personal Finance",
    about: "A personal loan helps you manage expenses such as medical emergencies, travel, weddings, education and other personal needs without providing collateral.",
    features: ["No collateral generally required", "Flexible loan tenure", "Quick application process", "Funds for multiple personal needs"],
    eligibility: ["Salaried or self-employed applicant", "Regular source of income", "Acceptable credit history", "Age and income as per lender policy"],
    documents: ["PAN Card", "Aadhaar Card", "Income proof", "Bank statements", "Address proof"],
  },
  {
    title: "Home Loan",
    desc: "Make your dream home a reality with suitable home financing.",
    icon: House,
    tag: "Home Finance",
    about: "A home loan is a financial facility that helps you purchase, construct or renovate a residential property. You repay the borrowed amount through monthly EMIs over an agreed tenure.",
    features: ["Finance for home purchase", "Home construction options", "Home renovation financing", "Flexible repayment tenure", "Potential tax benefits subject to applicable laws"],
    eligibility: ["Salaried or self-employed applicant", "Stable income source", "Suitable credit profile", "Property documents and valuation", "Eligibility as per lender policy"],
    documents: ["PAN Card and Aadhaar Card", "Address proof", "Salary slips or income proof", "Bank statements", "Property documents", "Photographs"],
  },
  {
    title: "Business Loan",
    desc: "Get financial support to expand and grow your business.",
    icon: BriefcaseBusiness,
    tag: "Business Finance",
    about: "A business loan provides funding to help businesses manage operations, expand activities, purchase inventory or invest in growth opportunities.",
    features: ["Business expansion funding", "Working capital support", "Equipment purchase", "Flexible loan options"],
    eligibility: ["Existing business or eligible startup", "Business income records", "Required business vintage", "Credit profile as per lender policy"],
    documents: ["PAN and Aadhaar Card", "Business registration proof", "Bank statements", "ITR and financial statements", "Business address proof"],
  },
  {
    title: "Education Loan",
    desc: "Support your educational journey and future career goals.",
    icon: GraduationCap,
    tag: "Student Finance",
    about: "An education loan helps students finance eligible higher education expenses in India or abroad, including tuition fees and other approved educational costs.",
    features: ["Tuition fee financing", "Eligible course-related expenses", "Study in India or abroad", "Repayment options as per lender policy"],
    eligibility: ["Admission to an eligible institution", "Student meets lender requirements", "Co-applicant may be required", "Course and expenses meet lender criteria"],
    documents: ["Student identity proof", "Admission letter", "Academic records", "Fee structure", "Co-applicant income proof", "Bank statements"],
  },
  {
    title: "Car Loan",
    desc: "Finance your dream car with convenient repayment plans.",
    icon: Car,
    tag: "Vehicle Finance",
    about: "A car loan helps you purchase a new or eligible used car by financing part or all of the approved vehicle cost.",
    features: ["New car financing", "Used car financing options", "Flexible repayment tenure", "EMI-based repayment"],
    eligibility: ["Eligible salaried or self-employed applicant", "Stable income", "Acceptable credit profile", "Vehicle meets lender requirements"],
    documents: ["PAN and Aadhaar Card", "Address proof", "Income proof", "Bank statements", "Vehicle quotation"],
  },
  {
    title: "Gold Loan",
    desc: "Access funds against eligible gold assets.",
    icon: Coins,
    tag: "Secured Finance",
    about: "A gold loan allows eligible customers to borrow money by pledging approved gold jewellery or ornaments as security.",
    features: ["Loan against eligible gold", "Secured borrowing facility", "Multiple repayment options", "Loan amount based on gold valuation"],
    eligibility: ["Ownership or authority to pledge gold", "Gold meets lender standards", "KYC verification", "Other lender conditions"],
    documents: ["PAN Card", "Aadhaar Card or accepted KYC", "Photograph", "Gold jewellery for valuation"],
  },
  {
    title: "Mortgage Loan",
    desc: "Explore financing options against eligible property.",
    icon: Building2,
    tag: "Property Finance",
    about: "A mortgage loan is a secured loan where eligible property is offered as collateral to obtain financing, subject to lender assessment.",
    features: ["Property-backed financing", "Funding for eligible requirements", "Repayment through EMIs", "Loan based on property valuation"],
    eligibility: ["Eligible property ownership", "Stable repayment capacity", "Clear property title", "Credit assessment by lender"],
    documents: ["Property ownership documents", "PAN and Aadhaar Card", "Income proof", "Bank statements", "Property tax records"],
  },
  {
    title: "Loan Against Property",
    desc: "Unlock the financial value of your owned property.",
    icon: House,
    tag: "Property Finance",
    about: "Loan Against Property allows property owners to use eligible residential or commercial property as collateral to raise funds.",
    features: ["Residential property options", "Commercial property options", "Funds for eligible personal or business needs", "Repayment through EMIs"],
    eligibility: ["Ownership of eligible property", "Sufficient repayment capacity", "Acceptable property valuation", "Credit assessment"],
    documents: ["Property documents", "Identity and address proof", "Income proof", "Bank statements", "Property tax receipts"],
  },
  {
    title: "Working Capital Loan",
    desc: "Manage daily expenses and business cash flow.",
    icon: Wallet,
    tag: "Business Finance",
    about: "A working capital loan helps businesses meet short-term operational expenses such as inventory purchases, salaries and supplier payments.",
    features: ["Daily operational funding", "Inventory management", "Cash flow support", "Short-term financing options"],
    eligibility: ["Operating business", "Business financial records", "Sufficient repayment capacity", "Lender-specific business criteria"],
    documents: ["Business registration", "PAN and Aadhaar Card", "Bank statements", "Financial statements", "GST returns, if applicable"],
  },
  {
    title: "Machinery Loan",
    desc: "Finance equipment and machinery for your business.",
    icon: Factory,
    tag: "Business Finance",
    about: "A machinery loan helps businesses purchase new or eligible used machinery and equipment for production, manufacturing or operations.",
    features: ["New machinery financing", "Eligible equipment purchase", "Business expansion support", "Repayment based on lender terms"],
    eligibility: ["Existing eligible business", "Machinery quotation", "Business repayment capacity", "Credit assessment"],
    documents: ["Business registration proof", "Machinery quotation", "PAN and Aadhaar Card", "Bank statements", "Financial statements"],
  },
  {
    title: "Two Wheeler Loan",
    desc: "Make your everyday commute easier with vehicle finance.",
    icon: Bike,
    tag: "Vehicle Finance",
    about: "A two-wheeler loan helps finance the purchase of an eligible new or used motorcycle or scooter through monthly instalments.",
    features: ["New two-wheeler financing", "Eligible used vehicle options", "EMI-based repayment", "Flexible tenure as offered by lenders"],
    eligibility: ["Eligible salaried or self-employed applicant", "Required age criteria", "Stable income", "Credit assessment"],
    documents: ["PAN and Aadhaar Card", "Address proof", "Income proof", "Bank statements", "Vehicle quotation"],
  },
  {
    title: "Commercial Vehicle Loan",
    desc: "Finance vehicles for your commercial transportation needs.",
    icon: Truck,
    tag: "Vehicle Finance",
    about: "A commercial vehicle loan helps eligible individuals and businesses purchase vehicles used for transportation, logistics and commercial activities.",
    features: ["Goods vehicle financing", "Passenger vehicle financing", "New and eligible used vehicles", "Business transportation support"],
    eligibility: ["Eligible individual or business", "Repayment capacity", "Vehicle and usage meet lender rules", "Credit assessment"],
    documents: ["Identity and address proof", "Business registration, if applicable", "Income proof", "Bank statements", "Vehicle quotation"],
  },
];



const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 35 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function Loans() {
  const [selectedLoan, setSelectedLoan] = useState(null);
  return (



    <main className="loan-section bg-[#071629] text-white overflow-hidden relative">
      {/* Background Video */}
  <video
    autoPlay
    loop
    muted
    playsInline
    className="fixed inset-0 w-full h-full md:h-auto object-cover z-0 pointer-events-none opacity-25!"
  >
    <source src="/background.mp4" type="video/mp4" />
  </video>

 

      {/* HERO */}
      <section className="relative pt-20! pb-10! md:pb-8! xl:pb-12! px-2! md:p-25! text-center z-10">
        <div className="absolute h-[400px] bg-[#d6a84f]/10 blur-[130px] rounded-full top-0 left-1/2 -translate-x-1/2" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10  mx-auto"
        >
          <span className="text-[#d6a84f] uppercase tracking-[5px] text-sm">
            Arthtree Financial Solutions
          </span>

          <h1 className="text-4xl md:text-6xl font-semibold mt-6! leading-tight">
            Find The Right
            <span className="block text-[#d6a84f]">
              Loan For You
            </span>
          </h1>

          <p className="text-gray-400 mt-6!  mx-auto text-base md:text-lg leading-8">
            Explore financing solutions designed around your personal,
            professional, and business goals.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-3 mt-9! px-8! py-4! rounded-full bg-[#d6a84f] text-[#071629] font-semibold hover:bg-white transition"
          >
            Explore Your Options
            <ArrowUpRight size={20} />
          </a>
        </motion.div>

        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#d6a84f]/50 to-transparent" />
      </section>

      {/* LOAN INTRO */}
      <section className="py-10! px-6! md:px-16! relative z-10 bg-[#0d20358d] mb-5!">
        <div className=" mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <span className="text-[#d6a84f] tracking-widest uppercase text-sm">
              Our Loan Solutions
            </span>

            <h2 className="text-3xl md:text-5xl font-semibold mt-4! leading-tight">
              Financial Support
              <span className="text-[#d6a84f]"> For Every Step</span>
            </h2>
          </div>

          <p className="text-gray-400 leading-8">
            From personal requirements to business expansion, discover
            different financing options in one place. Our team can help
            you explore suitable loan options based on your requirements
            and eligibility.
          </p>
        </div>
      </section>

      {/* LOAN CARDS */}
      <section className="px-6! md:px-16! pb-24! relative z-10">
        <div className=" mx-auto">

          <div className="text-center mb-14!">
            <span className="text-[#d6a84f] uppercase tracking-widest text-sm">
              Explore All Loans
            </span>
            <h2 className="text-3xl md:text-5xl font-semibold mt-4!">
              Choose Your <span className="text-[#d6a84f]">Solution</span>
            </h2>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {loans.map((loan, index) => {
              const Icon = loan.icon;

              return (
                <motion.div
                  key={loan.title}
                  variants={item}
                  whileHover={{ y: -9 }}
                  className="group relative p-7! rounded-2xl border border-white/10 bg-gradient-to-br from-[#10243b] to-[#091729] hover:border-[#d6a84f]/60 transition-all duration-300 shadow-md shadow-white/25 hover:shadow-none"
                >
                  <div className="flex justify-between items-start">
                    <div className="w-14 h-14 rounded-xl bg-[#d6a84f]/10 flex items-center justify-center text-[#d6a84f] group-hover:bg-[#d6a84f] group-hover:text-[#071629] transition">
                      <Icon size={28} />
                    </div>

                    <span className="text-xs text-gray-500">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                  </div>

                  <span className="text-xs text-[#d6a84f] mt-7! block">
                    {loan.tag}
                  </span>

                  <h3 className="text-xl font-semibold mt-2!">
                    {loan.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-7 mt-3! ">
                    {loan.desc}
                  </p>

                 <button
  onClick={() => setSelectedLoan(loan)}
  className="inline-flex items-center gap-2 text-[#d6a84f] mt-5! text-sm font-medium"
>
  Enquire Now
  <ArrowUpRight size={17} />
</button>

                  <div className="absolute bottom-0 left-7 right-7 h-px bg-gradient-to-r from-transparent via-[#d6a84f]/50 to-transparent opacity-0 group-hover:opacity-100 transition" />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20! px-6! md:px-16 bg-[#0d2035] relative z-10">
        <div className=" mx-auto text-center">
          <span className="text-[#d6a84f] uppercase tracking-widest text-sm">
            Why Arthtree
          </span>

          <h2 className="text-3xl md:text-5xl font-semibold mt-4!">
            Your Goals. Our <span className="text-[#d6a84f]">Priority.</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14! text-left">
            {[
              "Multiple loan options",
              "Guidance through the process",
              "Personalized assistance",
              "Support with documentation",
            ].map((feature) => (
              <div key={feature} className="flex gap-3 items-start">
                <CheckCircle2 className="text-[#d6a84f] shrink-0" />
                <p className="text-gray-300">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

     {/* LOAN DETAILS POPUP */}
{selectedLoan && (
  <div
    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4! backdrop-blur-md"
    onClick={() => setSelectedLoan(null)}
  >
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      onClick={(e) => e.stopPropagation()}
      className="relative max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-3xl border border-[#d6a84f]/40 bg-[#0b1d32] p-6! shadow-2xl md:p-10!"
    >
      {/* CLOSE BUTTON */}
      <button
        onClick={() => setSelectedLoan(null)}
        className="absolute right-5 top-5 rounded-full bg-white/10 p-2! text-white hover:bg-[#d6a84f] hover:text-[#071629]"
      >
        <X size={22} />
      </button>

      {/* LOAN HEADER */}
      <div className="border-b border-white/10 pb-7!">
        <div className="flex items-center gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#d6a84f]/10 text-[#d6a84f]">
            <selectedLoan.icon size={35} />
          </div>

          <div>
            <span className="text-sm uppercase tracking-[3px] text-[#d6a84f]">
              {selectedLoan.tag}
            </span>
            <h2 className="mt-2! text-2xl font-bold text-white md:text-4xl">
              {selectedLoan.title}
            </h2>
          </div>
        </div>

        <p className="mt-6! leading-8 text-gray-300">
          {selectedLoan.about}
        </p>
      </div>

      {/* FEATURES */}
      <div className="grid gap-8 py-8! md:grid-cols-2">
        <div>
          <h3 className="mb-5! text-xl font-semibold text-[#d6a84f]">
            Loan Features & Benefits
          </h3>

          <div className="space-y-4!">
            {selectedLoan.features.map((feature) => (
              <div key={feature} className="flex items-start gap-3">
                <CheckCircle2 size={20} className="mt-1! shrink-0 text-[#d6a84f]" />
                <p className="text-sm leading-6 text-gray-300">{feature}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ELIGIBILITY */}
        <div>
          <h3 className="mb-5! text-xl font-semibold text-[#d6a84f]">
            Eligibility Criteria
          </h3>

          <div className="space-y-4!">
            {selectedLoan.eligibility.map((point) => (
              <div key={point} className="flex items-start gap-3">
                <CheckCircle2 size={20} className="mt-1! shrink-0 text-[#d6a84f]" />
                <p className="text-sm leading-6 text-gray-300">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* DOCUMENTS */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6!">
        <h3 className="mb-5! text-xl font-semibold text-[#d6a84f]">
          Required Documents
        </h3>

        <div className="grid gap-4 sm:grid-cols-2">
          {selectedLoan.documents.map((doc) => (
            <div key={doc} className="flex items-center gap-3 text-sm text-gray-300">
              <FileText size={18} className="shrink-0 text-[#d6a84f]" />
              {doc}
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <div className="mt-8! flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs leading-5 text-gray-500">
          Eligibility, interest rates, loan amount and approval depend on the lender's terms and assessment.
        </p>

        <a
          href="/contact"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#d6a84f] px-7! py-3! font-semibold text-[#071629] transition hover:bg-white"
        >
          Apply Now <ArrowUpRight size={18} />
        </a>
      </div>
    </motion.div>
  </div>
)}

    </main>
  );
}