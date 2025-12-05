const AboutHeader = () => {
  return (
    <section
      className="
        relative w-full 
        bg-black text-white 
        border-l border-r border-[#262626]
        overflow-hidden
        flex justify-center items-center
        h-[220px] md:h-[260px] lg:h-[300px]
      "
    >
      {/* BACKGROUND IMAGE */}
      <img
        src="/Home/about.png"
        alt="background"
        className="absolute inset-0 w-full h-full object-cover opacity-70 mix-blend-lighten"
      />

      {/* GRID TEXTURE */}
      {/* <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: "url('/grid.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "auto",
        }}
      /> */}

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* CONTENT */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <h1 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-2">
          About Us
        </h1>

        <p className="text-neutral-300 text-xs md:text-sm leading-relaxed">
          Welcome to SquareUp, where collaboration, expertise, and client-centricity intersect
          to shape the future of digital innovation.
        </p>
      </div>
    </section>
  );
};

export default AboutHeader;
