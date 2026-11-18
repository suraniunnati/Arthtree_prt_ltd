
import { Eye, Target, Gem, Sprout, ArrowRight } from "lucide-react";
import PageHero from "../components/PageHero";

const values = [
  {
    title: "Our Vision",
    desc: "To be a trusted financial partner for every individual and business.",
    icon: Eye,
  },
  {
    title: "Our Mission",
    desc: "To provide innovative and reliable financial solutions.",
    icon: Target,
  },
  {
    title: "Our Values",
    desc: "Integrity, excellence and a client-centric approach.",
    icon: Gem,
  },
];

export default function About() {
  return (
    <>
      <PageHero
        label="ABOUT US"
        title="About Us"
        subtitle={"Your Trusted Financial\nGrowth Partner"}
        image="/about-bg.png"
      />
      <section className="about-frist bg-[#FAF6EE] px-6! py-14! md:px-16!">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
          <div className="about-frist-1 flex min-h-[300px] items-center justify-center rounded-xl bg-gradient-to-br from-[#E7D9BC] to-[#F8F1E5] p-8!">
            {/* <div className="text-center">
              <Sprout size={100} className="mx-auto text-[#B68B35]" />
              <h3 className="mt-4! font-serif text-2xl font-semibold text-[#071A2B]">
                Growing Together
              </h3>
              <p className="mt-2! text-sm text-slate-600">
                Building a stronger financial future
              </p>
            </div> */}
          </div>

          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#B68B35]">
              WHO WE ARE
            </p>
            <h2 className="mt-3! font-serif text-3xl font-semibold text-[#071A2B]">
              Who We Are?
            </h2>
            <p className="mt-5! text-sm leading-7 text-slate-600">
              At Arthtree Financial Solutions, we believe in creating long-term
              financial value through expert guidance, transparent advice and
              personalised solutions. Our mission is to help individuals and
              businesses achieve their financial goals with confidence.
            </p>
          </div>
        </div>
      </section>

      <section className="about-second">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#B68B35]">
            OUR VISION & MISSION
          </p>
          <h2 className="mt-3! font-serif text-3xl font-semibold text-[#071A2B]">
            Building a Stronger Financial Future
          </h2>

          <div className="mt-9! grid gap-5 md:grid-cols-3">
            {values.map(({ title, desc, icon: Icon }) => (
              <div
                key={title}
                className="about-second-boxs"
              >
                <Icon size={34} className="mx-auto text-[#C49A43]" />
                <h3 className="mt-4 font-serif text-xl font-semibold text-[#071A2B]">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
