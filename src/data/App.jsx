import { BrowserRouter, Routes, Route } from "react-router-dom";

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
import Help from "../pages/HelpSupport.jsx";
import Contact from "../pages/Contact.jsx";
import Loans from "../pages/Loans.jsx";
import Taxation from "../pages/Taxation";
import Insurance from "../pages/Insurance";
import Accounting from "../pages/Accounting";
import FirmRegistration from "../pages/FirmRegistration";
import Subsidy from "../pages/Subsidy";

import GlobalCoin from "../components/GlobalCoin.jsx";

function Home() {
  return (
    <section className="home-page relative">

      {/* ONE COIN FOR ALL SECTIONS */}
      <GlobalCoin />

      <Hero />

      <Solutions />

      <Aboutarth />

      <WhyChoose />

      <HowItWorks />

      <Testimonials />

    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div id="top" className="min-h-screen">

        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/about" element={<About />} />

            <Route path="/services" element={<Services />} />

            <Route path="/cards" element={<Cards />} />

            <Route path="/help" element={<Help />} />

            <Route path="/contact" element={<Contact />} />
            <Route path="/loans" element={<Loans />} />
            <Route path="/taxation" element={<Taxation />} />
            <Route path="/insurance" element={<Insurance />} />
            <Route path="/accounting" element={<Accounting />} />
            <Route path="/firmRegistration" element={<FirmRegistration />} />
            <Route path="/subsidy" element={<Subsidy />} />
          </Routes>
        </main>

        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;