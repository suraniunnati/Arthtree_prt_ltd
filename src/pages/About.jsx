import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <>
      <section className="hero text-black">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-14">
          <div>
            <p className="text-xs tracking-widest text-gold">— ABOUT US</p>
            <h1 className="mt-3 font-display text-5xl">About Us</h1>
            <p className="mt-3 text-sm leading-6">
              Your Trusted Financial
              <br />
              Growth Partner
            </p>
          </div>
          <div className="hidden text-8xl text-gold md:block">♧</div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 md:grid-cols-2">
        <img
          src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=85"
          alt="Financial advisor working"
          className="h-72 w-full rounded-xl object-cover shadow-lg"
        />

        <div>
          <h2 className="font-display text-3xl font-bold text-ink">
            Who We Are?
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-600">
            At Arthtree Financial Solutions, we believe in creating
            long-term financial value through expert guidance,
            transparent advice and personalised solutions.
            Our mission is to help individuals and businesses
            achieve their financial goals with confidence.
          </p>

          <Link
            to="/services"
            className="goldbtn mt-6 inline-block rounded px-5 py-3 text-sm"
          >
            Learn More →
          </Link>
        </div>
      </section>

      <section className="bg-white/70 px-6 py-14">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="text-xs tracking-widest text-gold">
              OUR VISION & MISSION
            </p>
            <h2 className="mt-3 font-display text-3xl text-ink">
              Building a Stronger Financial Future
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              ["◎", "Our Vision", "To be a trusted financial partner for every individual and business."],
              ["◉", "Our Mission", "To provide innovative and reliable financial solutions."],
              ["◇", "Our Values", "Integrity, Excellence and Client-Centric Approach."],
            ].map((item) => (
              <div key={item[1]} className="card rounded-xl p-7 text-center">
                <div className="text-4xl text-gold">{item[0]}</div>
                <h3 className="mt-3 font-display text-xl font-bold">
                  {item[1]}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item[2]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}