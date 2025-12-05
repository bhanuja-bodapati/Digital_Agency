const HeroWithNavbar = () => {
  return (
    <div className="relative w-full bg-black text-white overflow-hidden">

      

      {/* ---------------- HERO SECTION ---------------- */}
      <section
        className="
  relative w-full h-screen flex flex-col items-center justify-start text-center px-4
  border-l border-r border-b border-[#262626]
  pt-36 md:pt-40
  bg-black
  brightness-100 contrast-90
"

style={{
  backgroundImage: "url('/Common/grid.png')",
  backgroundRepeat: "repeat",
  backgroundSize: "auto",
}}

>
        {/* Slight Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto">

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-bold leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
            A Digital Product Studio <br className="hidden md:block" /> that will Work
          </h1>

          {/* Category Buttons — FIXED WITH COMMAS + AND */}
          <div className="mt-10 bg-neutral-900/70 border border-neutral-700 rounded-xl px-6 py-4 inline-flex gap-2 md:gap-3 flex-wrap backdrop-blur-md shadow-xl">

            <span className="text-neutral-300">For</span>

            <button className="bg-neutral-800 px-4 py-2 rounded-md text-sm">Startups</button>
            <span className="text-neutral-300">,</span>

            <button className="bg-neutral-800 px-4 py-2 rounded-md text-sm">Enterprise leaders</button>
            <span className="text-neutral-300">,</span>

            <button className="bg-neutral-800 px-4 py-2 rounded-md text-sm">Media & Publishers</button>
            <span className="text-neutral-300">and</span>

            <button className="bg-neutral-800 px-4 py-2 rounded-md text-sm">Social Good</button>
          </div>

          {/* CTA Buttons */}
          <div className="mt-10 flex justify-center gap-4">
            <button className="px-6 py-3 rounded-md bg-neutral-800 text-white shadow-lg">
              Our Works
            </button>

            <button className="px-6 py-3 rounded-md bg-lime-400 text-black font-medium shadow-xl">
              Contact Us
            </button>
          </div>
        </div>

        {/* WAVE IMAGE AT BOTTOM */}
   <img
  src="/public/Home/hero1.png"
  alt="hero wave"
  className="absolute bottom-0 left-0 w-full pointer-events-none brightness-150 contrast-150"
/>

      </section>
    </div>

  );
};

export default HeroWithNavbar;
