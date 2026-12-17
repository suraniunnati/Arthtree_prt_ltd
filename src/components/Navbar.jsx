
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import {
  Menu,
  X,
  ChevronDown,
  Phone,
} from "lucide-react";

const services = [
  { name: "Loan", path: "/Loans" },
  { name: "Taxation", path: "/Taxation" },
  { name: "Insurance", path: "/Insurance" },
  { name: "Accounting", path: "/Accounting" },
  { name: "Firm Registration", path: "/FirmRegistration" },
  { name: "Subsidy", path: "/Subsidy" },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMobile = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  return (
    <nav className="absolute top-0 z-50 w-full text-white">
      <div className="mx-auto w-full px-5 lg:px-8">

        <div className="flex h-25 items-center justify-between px-5! xl:justify-evenly xl:px-0!">

          {/* Logo */}
          <div className="logo">
            <Link to="/" onClick={closeMobile}>
              <img
                src="/logo.png"
                alt="Arthtree Logo"
                className="h-auto w-36 object-contain md:w-60"
              />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-7 lg:flex">

            <Link to="/" className="nav-link">
              Home
            </Link>

            {/* Desktop Services Dropdown */}
            <div className="group relative">

              <button className="nav-link flex items-center gap-1">
                <Link to="/services" className="nav-link">
                  Services
                </Link>
                <ChevronDown size={16} />
              </button>

              <div className="invisible absolute left-0 top-full w-60! pt-4! opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100">
                <div className="rounded-xl bg-white py-3! text-[#071A35] shadow-xl">

                  {services.map((service) => (
                    <Link
                      key={service.name}
                      to={service.path}
                      className="block px-5! py-2! hover:bg-[#F5F0E5] hover:text-[#B58A3B]"
                    >
                      {service.name}
                    </Link>
                  ))}

                </div>
              </div>
            </div>

            <Link to="/Cards" className="nav-link">
              Cards
            </Link>

            <Link to="/About" className="nav-link">
              About Us
            </Link>

            <Link to="/HelpSupport" className="nav-link">
              Help & Support
            </Link>

            <Link to="/Contact" className="nav-link">
              Contact Us
            </Link>

          </div>

          {/* Contact Button + Mobile Menu */}
          <div>
           <div className="flex items-center gap-5">
              <div className="yellow-btn max-lg:hidden! lg:flex">
              <a
                href="/login"
                className="hidden gap-3 lg:flex"
              >
                Login
              </a>
            </div>
            
            <div className="yellow-btn max-lg:hidden! lg:flex">
              <a
                href="tel:+917990584650"
                className="hidden gap-3 lg:flex"
              >
                Get Started
                <ArrowRight size={20} />
              </a>
            </div>
           </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-[#D4AF62] lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X size={30} />
              ) : (
                <Menu size={30} />
              )}
            </button>

          </div>

        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-white p-5! lg:hidden">

            <Link
              to="/"
              onClick={closeMobile}
              className="mobile-link"
            >
              Home
            </Link>

            {/* Mobile Services Dropdown */}
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="mobile-link flex w-full items-center justify-between"
            >
              Services

              <ChevronDown
                className={`transition-transform duration-300 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
                size={18}
              />
            </button>

            {/* All Services Directly Visible */}
            {servicesOpen && (
              <div className="ml-4 border-l border-[#D4AF62] pl-4! text-black">

                {services.map((service) => (
                  <Link
                    key={service.name}
                    to={service.path}
                    onClick={closeMobile}
                    className="mobile-sub-link block"
                  >
                    {service.name}
                  </Link>
                ))}

              </div>
            )}

            <Link
              to="/Cards"
              onClick={closeMobile}
              className="mobile-link"
            >
              Cards
            </Link>

            <Link
              to="/About"
              onClick={closeMobile}
              className="mobile-link"
            >
              About Us
            </Link>

            <Link
              to="/HelpSupport"
              onClick={closeMobile}
              className="mobile-link"
            >
              Help & Support
            </Link>

            <Link
              to="/Contact"
              onClick={closeMobile}
              className="mobile-link"
            >
              Contact Us
            </Link>

            {/* Mobile Contact Button */}
            <a
              href="tel:+917990584650"
              onClick={closeMobile}
              className="m-2! mt-5! flex items-center justify-center gap-2 rounded-lg bg-[#D4AF62] py-3! font-bold text-[#071A35]"
            >
              <Phone size={18} />
              +91 7990584650
            </a>

          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
