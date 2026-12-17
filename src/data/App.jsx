
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import Solutions from "../components/Solutions.jsx";
import Aboutarth from "../components/About-arth.jsx";
import WhyChoose from "../components/why-choose.jsx";
import HowItWorks from "../components/HowItWorks";
import Testimonials from "../components/Testimonials.jsx";

import Footer from "../components/Footer.jsx";
import About from "../pages/About.jsx";
import Services from "../pages/services.jsx";
import Cards from "../pages/Card.jsx";
import HelpSupport from "../pages/HelpSupport.jsx";
import Contact from "../pages/Contact.jsx";
import Loans from "../pages/Loans.jsx";
import Taxation from "../pages/Taxation";
import Insurance from "../pages/Insurance";
import Accounting from "../pages/Accounting";
import FirmRegistration from "../pages/FirmRegistration";
import Subsidy from "../pages/Subsidy";
import Login from "../pages/Login.jsx";

import GlobalCoinBackground from "../components/GlobalCoinBackground";
import ArthtreeLoader from "../components/ArthtreeLoader";
import ScrollToTop from "../components/ScrollToTop";

import Reveal from "../components/Reveal";

// HOME PAGE
function Home() {
  return (
    <div className="home-page relative">

      {/* HERO SECTION */}
      <section className="relative">
        <GlobalCoinBackground />

        <Reveal y={30} amount={0.1}>
          <Hero />
        </Reveal>
      </section>

      {/* SOLUTIONS SECTION */}
      <section>
        <Reveal y={70}>
          <Solutions />
        </Reveal>
      </section>

      {/* ABOUT SECTION */}
      <section>
        <Reveal y={70}>
          <Aboutarth />
        </Reveal>
      </section>

      {/* WHY CHOOSE SECTION */}
      <section>
        <Reveal y={70}>
          <WhyChoose />
        </Reveal>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section>
        <Reveal y={70}>
          <HowItWorks />
        </Reveal>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section>
        <Reveal y={70}>
          <Testimonials />
        </Reveal>
      </section>

    </div>
  );
}

// MAIN APP CONTENT
function AppContent() {
  const location = useLocation();

  const [showLoader, setShowLoader] = useState(
    location.pathname === "/"
  );

  // Hide Navbar and Footer on Login page
  const hideHeaderFooter = location.pathname === "/login";

  return (
    <>
      <ScrollToTop />

      {/* LOADER */}
      <AnimatePresence>
        {showLoader && location.pathname === "/" && (
          <ArthtreeLoader
            onComplete={() => setShowLoader(false)}
          />
        )}
      </AnimatePresence>

      {/* WEBSITE */}
      <div id="top" className="min-h-screen">

        {/* NAVBAR - Hidden on Login */}
        {!hideHeaderFooter && <Navbar />}

        <main>
          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/about" element={<About />} />

            <Route path="/services" element={<Services />} />

            <Route path="/cards" element={<Cards />} />

            <Route path="/HelpSupport" element={<HelpSupport />} />

            <Route path="/contact" element={<Contact />} />

            <Route path="/loans" element={<Loans />} />

            <Route path="/taxation" element={<Taxation />} />

            <Route path="/insurance" element={<Insurance />} />

            <Route path="/accounting" element={<Accounting />} />

            {/* LOGIN PAGE */}
            <Route path="/login" element={<Login />} />

            <Route
              path="/firmRegistration"
              element={<FirmRegistration />}
            />

            <Route path="/subsidy" element={<Subsidy />} />

          </Routes>
        </main>

        {/* FOOTER - Hidden on Login */}
        {!hideHeaderFooter && <Footer />}

      </div>
    </>
  );
}

// BROWSER ROUTER
function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
