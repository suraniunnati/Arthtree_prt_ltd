
export default function PageHero({ label, title, subtitle, icon: Icon }) {
  return (
    <section className="relative flex min-h-[250px] items-center overflow-hidden bg-[#071A2B] px-6 py-12 text-white md:px-16">
      <div className="absolute -right-10 top-[-100px] h-96 w-96 rounded-full border border-[#D4AF62]/20" />
      <div className="absolute right-16 top-[-40px] h-72 w-72 rounded-full border border-[#D4AF62]/20" />

      <div className="relative z-10 max-w-xl">
        <p className="mb-4 text-xs font-bold tracking-[0.25em] text-[#D4AF62]">
          — {label}
        </p>
        <h1 className="font-serif text-4xl font-semibold md:text-5xl">{title}</h1>
        <p className="mt-3 whitespace-pre-line text-sm leading-6 text-white/80 md:text-base">
          {subtitle}
        </p>
      </div>

      {Icon && (
        <div className="absolute right-[12%] hidden md:block">
               <img url="/about-bg.png"/>
          {/* <Icon
       
            // size={145}
            // strokeWidth={1.1}
            // className="text-[#E9C875] drop-shadow-[0_0_20px_rgba(212,175,98,0.5)]"
          /> */}
        </div>
      )}
    </section>
  );
}
