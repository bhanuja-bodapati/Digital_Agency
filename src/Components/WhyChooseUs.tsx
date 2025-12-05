const WhyChooseUs = () => {
  return (
    <section className="relative w-full bg-black text-white border-l border-r border-b border-[#262626]">

      {/* Top Wave Background */}
      <div className="relative w-full h-[220px] overflow-hidden">

        {/* Wave */}
        <img
          src="/Home/whychoose.png"
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-lighten"
          alt=""
        />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage: "url('/Common/grid.png')",
            backgroundRepeat: "repeat",
          }}
        ></div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Text */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Why Choose SquareUp?</h2>
          <p className="text-neutral-300 max-w-2xl text-sm md:text-base">
            Experience excellence in digital craftsmanship with our team of skilled professionals
            dedicated to delivering exceptional results.
          </p>
        </div>
      </div>

      {/* ---------------- GRID WITH BORDERS ---------------- */}
      <div
        className="
          relative z-10 max-w-7xl mx-auto 
          grid grid-cols-1 md:grid-cols-2 
          border-t border-[#1e1e1e]
        "
      >

        {/* ========= FEATURE 1 ========= */}
        <div className="p-10 space-y-5 border-b md:border-b border-[#1e1e1e] md:border-r">

          {/* Glow Icon */}
          <div className="w-14 h-14 rounded-xl bg-[#0D0D0D] border border-[#1f1f1f] relative flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-lime-400/20 to-transparent opacity-50"></div>
            <img src="/Home/icon4.png" className="relative h-7" />
          </div>

          <h3 className="text-xl font-semibold">Expertise</h3>

          <p className="text-neutral-300 leading-relaxed">
            Our skilled professionals stay updated with the latest digital trends and best practices.
          </p>
        </div>

        {/* ========= FEATURE 2 ========= */}
        <div className="p-10 space-y-5 border-b md:border-b border-[#1e1e1e]">

          {/* Glow Icon */}
          <div className="w-14 h-14 rounded-xl bg-[#0D0D0D] border border-[#1f1f1f] relative flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-lime-400/20 to-transparent opacity-50"></div>
            <img src="/Home/icon5.png" className="relative h-7" />
          </div>

          <h3 className="text-xl font-semibold">Client-Centric Approach</h3>

          <p className="text-neutral-300 leading-relaxed">
            We listen to your challenges and tailor solutions that fit your goals.
          </p>
        </div>

        {/* ========= FEATURE 3 ========= */}
        <div className="p-10 space-y-5 border-b md:border-b-0 md:border-r border-[#1e1e1e]">

          {/* Glow Icon */}
          <div className="w-14 h-14 rounded-xl bg-[#0D0D0D] border border-[#1f1f1f] relative flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-lime-400/20 to-transparent opacity-50"></div>
            <img src="/Home/icon6.png" className="relative h-7" />
          </div>

          <h3 className="text-xl font-semibold">Results-Driven Solutions</h3>

          <p className="text-neutral-300 leading-relaxed">
            We build digital products that enhance experiences and deliver real growth.
          </p>
        </div>

        {/* ========= FEATURE 4 ========= */}
        <div className="p-10 space-y-5">

          {/* Glow Icon */}
          <div className="w-14 h-14 rounded-xl bg-[#0D0D0D] border border-[#1f1f1f] relative flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-lime-400/20 to-transparent opacity-50"></div>
            <img src="/Home/icon7.png" className="relative h-7" />
          </div>

          <h3 className="text-xl font-semibold">Collaborative Partnership</h3>

          <p className="text-neutral-300 leading-relaxed">
            We support your product long-term with updates, maintenance, and guidance.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
