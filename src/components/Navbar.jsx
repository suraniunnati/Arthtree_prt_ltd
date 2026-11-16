
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  ChevronRight,
} from "lucide-react";

const services = [
  {
    name: "Loan",
    submenu: [
      "Car Loan",
      "Home Loan",
    ],
  },
  { name: "Taxation" },
  { name: "Insurance" },
  { name: "Accounting" },
  { name: "Firm Registration" },
  { name: "Subsidy" },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [loanOpen, setLoanOpen] = useState(false);

  const closeMobile = () => {
    setMobileOpen(false);
    setServicesOpen(false);
    setLoanOpen(false);
  };

  return (
    <nav className="absolute top-0 z-50 text-white w-full">
      <div className="w-full mx-auto px-5 lg:px-8">

        <div className="h-25 flex items-center xl:justify-evenly justify-between px-5! xl:px-0!">

          {/* Logo */}
          <div className="logo">
          <Link to="/" onClick={closeMobile}>
            <img
              src="/logo.png"
              alt="Arthtree Logo"
              className="w-36 md:w-60 h-auto object-contain"
              // style={{filter: 'drop-shadow(0px 0px 0.75rem white)'}}
            />
          </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-7">

            <Link to="/" className="nav-link">
              Home
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button className="nav-link flex items-center gap-1">
                Services
                <ChevronDown size={16} />
              </button>

              <div className="absolute left-0 top-full pt-4 w-60 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-300">
                <div className="bg-white text-[#071A35] rounded-xl shadow-xl py-3">

                  {services.map((service) => (
                    <div key={service.name} className="relative group/sub">

                      {service.submenu ? (
                        <>
                          <button
                            onClick={() => setLoanOpen(!loanOpen)}
                            className="w-full flex justify-between items-center px-5 py-3 hover:bg-[#F5F0E5] hover:text-[#B58A3B]"
                          >
                            {service.name}
                            <ChevronRight size={16} />
                          </button>

                          <div className="absolute left-full top-0 w-48 bg-white shadow-xl rounded-xl py-2 invisible opacity-0 group-hover/sub:visible group-hover/sub:opacity-100 transition-all">
                            {service.submenu.map((item) => (
                              <Link
                                key={item}
                                to="/services"
                                className="block px-5 py-3 hover:bg-[#F5F0E5] hover:text-[#B58A3B]"
                              >
                                {item}
                              </Link>
                            ))}
                          </div>
                        </>
                      ) : (
                        <Link
                          to="/services"
                          className="block px-5 py-3 hover:bg-[#F5F0E5] hover:text-[#B58A3B]"
                        >
                          {service.name}
                        </Link>
                      )}

                    </div>
                  ))}

                </div>
              </div>
            </div>

            <Link to="/cards" className="nav-link">
              Cards
            </Link>

            <Link to="/about" className="nav-link">
              About Us
            </Link>

            <Link to="/help" className="nav-link">
              Help & Support
            </Link>
             <Link to="/contact" className="nav-link">
              Contact Us
            </Link>
          </div>

          {/* Contact Button */}
          <div>
          <div className="yellow-btn max-lg:hidden! lg:flex">
          <a
            href="tel:+917990584650"
            className=" hidden lg:flex gap-3"
          >
            Get Started
              <ArrowRight size={20} />
          </a>
          </div>
            {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-[#D4AF62]"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
</div>
        

        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="lg:hidden p-5 border-t border-white/10 bg-white">

            <Link
              to="/"
              onClick={closeMobile}
              className="mobile-link"
            >
              Home
            </Link>

            {/* Mobile Services */}
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="mobile-link w-full flex justify-between items-center"
            >
              Services
              <ChevronDown
                className={`transition-transform ${
                  servicesOpen ? "rotate-180" : ""
                }`}
                size={18}
              />
            </button>

            {servicesOpen && (
              <div className="ml-4 border-l border-[#D4AF62] pl-4">

                {/* Loan Submenu */}
                <button
                  onClick={() => setLoanOpen(!loanOpen)}
                  className="mobile-sub-link w-full flex justify-between items-center"
                >
                  Loan
                  <ChevronDown
                    className={`transition-transform ${
                      loanOpen ? "rotate-180" : ""
                    }`}
                    size={16}
                  />
                </button>

                {loanOpen && (
                  <div className="ml-4 border-l border-white/20 pl-4">
                    {["Car Loan", "Home Loan"].map((item) => (
                      <Link
                        key={item}
                        to="/services"
                        onClick={closeMobile}
                        className="mobile-sub-link"
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                )}

                {services.slice(1).map((service) => (
                  <Link
                    key={service.name}
                    to="/services"
                    onClick={closeMobile}
                    className="mobile-sub-link"
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            )}

            <Link
              to="/cards"
              onClick={closeMobile}
              className="mobile-link"
            >
              Cards
            </Link>

            <Link
              to="/about"
              onClick={closeMobile}
              className="mobile-link"
            >
              About Us
            </Link>

            <Link
              to="/support"
              onClick={closeMobile}
              className="mobile-link"
            >
              Help & Support
            </Link>

            <a
              href="tel:+917990584650"
              onClick={closeMobile}
              className="flex items-center justify-center gap-2 mt-5 bg-[#D4AF62] text-[#071A35] py-3 rounded-lg font-bold m-2!"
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
