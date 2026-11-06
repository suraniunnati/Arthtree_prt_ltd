
export default function PageHero({ label, title, subtitle, image }) {
  return (
    <section className="pageHero">
      

      {/* Background circles */}
      <div className="bg-circle-1" />
      <div className="bg-circle-2" />
     
      {/* Left Content */}
      <div className="z-10 w-1/2 text-center">
        <p className="mb-4! text-xs font-bold tracking-[0.25em] text-[#D4AF62]">
          — {label}
        </p>

        <h1 className="font-serif text-4xl font-semibold md:text-5xl">
          {title}
        </h1>

        <p className="mt-3! whitespace-pre-line text-sm leading-6 text-white/80 md:text-base">
          {subtitle}
        </p>
      </div>

      {/* Right Image */}
      {image && (
        <div className="right-image absolute right-0 top-0 hidden h-full w-1/2 items-end justify-center md:flex ">
          <img
            src={image}
            alt={title}
            className="h-[85%] w-full object-contain object-center"
          />
        </div>
      )}
    </section>
  );
}
