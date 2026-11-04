import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../components/Navbar.jsx"
import Hero from "../components/Hero.jsx"
import Solutions from "../components/Solutions.jsx"
import Aboutarth from "../components/About-arth.jsx"

function Home() {
  return (
    <section >
      <Hero />
      <Solutions/>
       <Aboutarth />
    </section>
  );
}

function About() {
  return <h1 className="p-10 text-3xl">About Arthtree</h1>;
}

function Services() {
  return <h1 className="p-10 text-3xl">Our Services</h1>;
}

function Contact() {
  return <h1 className="p-10 text-3xl">Contact Us</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;