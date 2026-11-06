import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../components/Navbar.jsx"
import Hero from "../components/Hero.jsx"
import Solutions from "../components/Solutions.jsx"
import Aboutarth from "../components/About-arth.jsx"
import WhyChoose from "../components/why-choose.jsx"
import HowItWorks from "../components/HowItWorks"
import Testimonials from "../components/Testimonials.jsx"
import Footer from "../components/Footer.jsx"
import About from "../pages/About.jsx"
import Services from "../pages/services.jsx"
import Cards from "../pages/Card.jsx"
import Help from "../pages/HelpSupport.jsx"
import Contact from "../pages/Contact.jsx"

function Home() {
  return (
    <section >
      <Hero />
      <Solutions/>
       <Aboutarth />
       <WhyChoose/>
         <HowItWorks />
          <Testimonials />
          {/* <Footer/> */}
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
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;