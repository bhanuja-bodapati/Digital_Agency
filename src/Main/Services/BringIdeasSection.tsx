const BringIdeasSection = () => {
  return (
    <section
      className="
        relative w-full 
        bg-black text-white
        border-l border-r border-[#262626]
        overflow-hidden
        flex justify-center items-center
        h-[330px] md:h-[380px] lg:h-[420px]
      "
    >
      {/* WAVE BACKGROUND */}
      <img
        src="/Home/thanku.png"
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
      ></div> */}

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* CONTENT */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto flex flex-col items-center gap-6">

        {/* ICON */}
        <div className="w-16 h-16 bg-lime-400 rounded-md flex items-center justify-center shadow-lg">
          <img src="/public/Common/logo.png" alt="logo" className="w-7 h-7 object-contain" />
        </div>

        {/* TITLE */}
        <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold leading-snug">
          Let us Bring your Ideas to Life in the Digital World.
        </h2>

        {/* DESCRIPTION */}
        <p className="text-neutral-300 text-sm md:text-base leading-relaxed max-w-2xl">
          No matter which services you choose, we are committed to delivering exceptional results 
          that exceed your expectations. Our multidisciplinary team works closely together to ensure 
          seamless collaboration and a unified vision for your digital product.
        </p>

        {/* BUTTON */}
        <button
          className="
            bg-lime-400 text-black px-6 py-2 
            rounded-md font-medium 
            hover:bg-lime-500 transition
          "
        >
          Start Project
        </button>

      </div>
    </section>
  );
};

export default BringIdeasSection;
