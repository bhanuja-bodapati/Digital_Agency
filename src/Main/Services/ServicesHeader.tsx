
const ServicesHeader = () => {
  return (
    <section

      className="
        relative w-full 
        border-l border-r border-[#262626]
        bg-black text-white
        overflow-hidden
        flex justify-center items-center
        h-[260px] md:h-[300px] lg:h-[320px]
      "
    >
      {/* WAVE BACKGROUND */}
      <img
        src="/Home/service1.png"
        alt="wave"
        className="
          absolute inset-0 w-full h-full 
          object-cover opacity-70 
          mix-blend-lighten
        "
      />

      {/* GRID TEXTURE BACKGROUND */}
      {/* <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: "url('/grid.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "auto",
        }}
      ></div> */}

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* CONTENT */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
          Our Services
        </h2>

        <p className="text-neutral-300 text-sm md:text-base leading-relaxed">
          Transform your brand with our innovative digital solutions that captivate 
          and engage your audience.
        </p>
      </div>
    </section>
  );
};

export default ServicesHeader;
