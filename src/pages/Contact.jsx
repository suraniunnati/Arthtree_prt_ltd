
import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import PageHero from "../components/PageHero";
// import emailjs from "@emailjs/browser";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);
  setStatus("");

  try {
    const response = await fetch(
      "https://formsubmit.co/ajax/suraniunnati5@gmail.com",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: "New Contact Message - Arthtree Website",
        }),
      }
    );

    const data = await response.json();

    if (String(data.success) !== "true") {
      throw new Error(data.message || "Message sending failed");
    }

    setStatus("success");

    setForm({
      name: "",
      email: "",
      message: "",
    });

  } catch (error) {
    console.error("Form Error:", error);
    setStatus(error.message || "Something went wrong!");
  } finally {
    setLoading(false);
  }
};
  return (
    <>
      <PageHero
        label="CONTACT US"
        title="Contact Us"
        subtitle="We'd love to hear from you"
        image="/contact-bg.png"
      />

      <section className="bg-[#FAF6EE] px-6! py-14! md:px-26!">
        <div className="mx-auto grid  gap-10 lg:grid-cols-[0.9fr_1.4fr]">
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
                Office No. 305, Shaligram Arcade,
                Near Vaishnodevi Circle, S.G. Highway,
                Ahmedabad, Gujarat, India.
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
              disabled={loading}
              className="mt-5! inline-flex items-center rounded-md
    bg-[#D4AF62] px-7! py-3! text-sm font-semibold
    text-[#071A2B] transition hover:bg-[#c49a43]
    disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send Message"}

              {!loading && <Send className="ml-2! inline" size={15} />}
            </button>

            {status === "success" && (
              <p className="mt-4! text-sm font-medium text-green-600">
                ✓ Your message has been sent successfully!
              </p>
            )}

            {status && status !== "success" && (
              <p className="mt-4 text-sm text-red-600">
                Error: {status}
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="bg-[#FAF6EE] px-6! py-5! md:py-14! md:px-16!">
        <div className="mx-auto">
          <div className="mb-8! text-center">
            <p className="text-xs font-bold tracking-[0.2em] text-[#B68B35]">
              FIND US
            </p>

            <h2 className="mt-3! font-serif text-3xl font-semibold text-[#071A2B]">
              Visit Our Office
            </h2>

            <p className="mt-3! text-slate-600">
              Office No. 305, Shaligram Arcade, Ahmedabad, Gujarat
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-2 border-[#D4AF62]/40 shadow-xl">
            <iframe
              title="Arthtree Financial Solutions Office Location"
              src="https://www.google.com/maps?q=23.0242437,72.4767437&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full"
            />
          </div>

          <div className="mt-5! text-center">
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=23.0242437,72.4767437"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-[#071A2B] px-7! py-3! text-sm font-semibold text-white transition hover:bg-[#B18B3E]"
            >
              Get Directions →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
