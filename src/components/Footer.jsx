import { Link } from "react-router-dom";
import {
  Sprout,
  Phone,
  Mail,
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";
import { useState, useEffect } from "react";

const quickLinks = [
  { name: "Home", href: "/",  },
  { name: "Services", href: "/Services" },
  { name: "About Us", href: "/About" },
  { name: "Cards", href: "/Cards" },
  { name: "Help & Support", href: "/HelpSupport" },
];
const services = [
  { name: "Loan Assistance", href: "/Loans" },
  { name: "Taxation", href: "/Taxation" },
  { name: "Insurance", href: "/Insurance" },
  { name: "Accounting", href: "/Accounting" },
  { name: "Firm Registration", href: "/FirmRegistration" },
  { name: "Subsidy Guidance", href: "/Subsidy" },
];



export default function Footer() {
  const [showTop, setShowTop] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setShowTop(window.scrollY > 300);
  };

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, []);
  return (
    <footer className="Footer relative z-2">

      <div className="mx-auto max-w-[1450px]">

        {/* Main footer */}
        <div className="main-footer ">

          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Arthtree Logo"
                className="w-36 md:w-60 absolute object-contain"
              // style={{filter: 'drop-shadow(0px 0px 0.75rem white)'}}
              />
            </a>

            <p className="mt-10! max-w-[240px] text-xs leading-7 text-[#9AAAB5]">
              Thoughtful financial guidance for the goals you're growing
              towards. Your trusted partner for a confident tomorrow.
            </p>

            {/* Social links */}
            <div className="mt-6! flex gap-3">
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center border border-white/15 text-xs text-[#D4AF62] hover:bg-[#D4AF62] hover:text-[#071A2B]"
              >
                <img src="/instagram.svg" alt="" width={24} height={24}/>
              </a>

              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center border border-white/15 text-xs text-[#D4AF62] hover:bg-[#D4AF62] hover:text-[#071A2B]"
              >
                <img src="/linkedin.svg" alt="" width={24} height={24} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-6! text-[10px] font-semibold tracking-[2px] text-[#D4AF62]">
              EXPLORE
            </h3>
<ul className="space-y-1!">
  {quickLinks.map((link) => (
    <li key={link.name}>
      <Link
        to={link.href}
        className="group inline-flex items-center gap-1 text-xs text-[#AAB7C0] transition-colors hover:text-[#D4AF62]"
      >
        {link.name}

        <ArrowUpRight
          size={11}
          className="opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
        />
      </Link>
    </li>
  ))}
</ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6! text-[10px] font-semibold tracking-[2px] text-[#D4AF62]">
              OUR SERVICES
            </h3>

           <ul className="space-y-1!">
  {services.map((service) => (
    <li key={service.name}>
      <Link
        to={service.href}
        className="group inline-flex items-center gap-1 text-xs text-[#AAB7C0] transition-colors hover:text-[#D4AF62]"
      >
        {service.name}

        <ArrowUpRight
          size={11}
          className="opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
        />
      </Link>
    </li>
  ))}
</ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6! text-[10px] font-semibold tracking-[2px] text-[#D4AF62]">
              GET IN TOUCH
            </h3>

            <div className="space-y-5!">
              <a
                href="tel:+917990584650"
                className="flex items-center gap-3! text-xs text-[#AAB7C0] transition-colors hover:text-[#D4AF62]"
              >
                <Phone size={15} className="shrink-0 text-[#D4AF62]" />
                +91 79905 84650
              </a>

              <a
                href="mailto:s.dholakiya@gmail.ca.in"
                className="flex items-center gap-3 text-xs text-[#AAB7C0] transition-colors hover:text-[#D4AF62]"
              >
                <Mail size={15} className="shrink-0 text-[#D4AF62]" />
                s.dholakiya@gmail.ca.in
              </a>
            </div>

            <a
              href="#contact"
              className="footer-btn "
            >
              Contact Us
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-start justify-between gap-4 pt-6! text-[10px] text-[#82939F] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Arthtree Advisor Pvt. Ltd. All rights
            reserved.
          </p>

          <p className="text-[#AAB7C0]">
            Built with clarity. Growing with you.
          </p>

          <a
            href="#home"
            id="back-to-top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
            className={`group flex items-center gap-2 text-[#D4AF62] transition-all duration-500 hover:text-white ${showTop
                ? "visible translate-y-0 opacity-100"
                : "invisible translate-y-5 opacity-0"
              }`}
          >
            Back to top
            <ArrowUp
              size={13}
              className="transition-transform group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
