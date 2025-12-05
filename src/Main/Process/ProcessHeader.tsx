const ProcessHeader = () => {
  return (
    <section
      className="
        relative w-full 
        border-l border-r border-[#262626]
        bg-black text-white 
        overflow-hidden
        flex justify-center items-center
        h-[220px] md:h-[260px] lg:h-[300px]
      "
    >
      {/* WAVE BACKGROUND */}
      <img
        src="/Home/process.png"
        alt="wave"
        className="
          absolute inset-0 w-full h-full 
          object-cover opacity-70 
          mix-blend-lighten
        "
      />

      {/* GRID TEXTURE */}
      {/* <div
        className="absolute inset-0 opacity-60"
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
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          Process of Starting the Project
        </h2>

        <p className="text-neutral-300 text-sm md:text-base leading-relaxed">
          At SquareUp, we value transparency, collaboration, and delivering exceptional results.
        </p>
      </div>
    </section>
  );
};

export default ProcessHeader;
