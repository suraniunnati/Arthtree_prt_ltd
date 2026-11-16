
import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import PageHero from "../components/PageHero";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Website enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nMessage: ${form.message}`
    );

    window.location.href =
      `mailto:info@arthtree.in?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <PageHero
  label="CONTACT US"
  title="Contact Us"
  subtitle="We'd love to hear from you"
  image="/contact-bg.png"
/>

      <section className="bg-[#FAF6EE] px-6! py-14! md:px-16!">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.4fr]">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#071A2B]">
              Get in Touch
            </h2>
            <p className="mt-3! text-sm leading-6 text-slate-600">
              Have any questions or need assistance? Reach out to us and
              we'll be happy to help.
            </p>

            <div className="mt-7! space-y-5!">
              <a
                href="tel:+917990584650"
                className="flex items-center gap-4 text-sm text-[#071A2B]"
              >
                <span className="rounded-full bg-[#D4AF62]/20 p-3!">
                  <Phone size={18} />
                </span>
                +91 7990584650
              </a>

              <a
                href="mailto:s.dholakiya@gmail.ca.in"
                className="flex items-center gap-4 text-sm text-[#071A2B]"
              >
                <span className="rounded-full bg-[#D4AF62]/20 p-3!">
                  <Mail size={18} />
                </span>
                s.dholakiya@gmail.ca.in
              </a>

              <div className="flex items-center gap-4 text-sm text-[#071A2B]">
                <span className="rounded-full bg-[#D4AF62]/20 p-3!">
                  <MapPin size={18} />
                </span>
                Add your actual office address here
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#EEE6D9] bg-white p-6! shadow-sm md:p-8!"
          >
            <h2 className="mb-6! font-serif text-2xl font-semibold text-[#071A2B]">
              Send Us a Message
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                type="text"
                placeholder="Your Name *"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                className="rounded-md border border-[#E8E1D7] px-4! py-3! text-sm outline-none focus:border-[#D4AF62]"
              />

              <input
                required
                type="email"
                placeholder="Your Email *"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                className="rounded-md border border-[#E8E1D7] px-4! py-3! text-sm outline-none focus:border-[#D4AF62]"
              />
            </div>

            <textarea
              required
              rows="5"
              placeholder="Your Message *"
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
              className="mt-4! w-full resize-none rounded-md border border-[#E8E1D7] px-4! py-3! text-sm outline-none focus:border-[#D4AF62]"
            />

            <button
              type="submit"
              className="mt-5! rounded-md bg-[#D4AF62] px-7! py-3! text-sm font-semibold text-[#071A2B] transition hover:bg-[#c49a43]"
            >
              Send Message <Send className="ml-2! inline" size={15} />
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
