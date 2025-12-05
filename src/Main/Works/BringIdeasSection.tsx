const BringIdeasSection = () => {
  return (
    <section
      className="
        relative w-full 
        border-l border-r border-[#262626]
        bg-black text-white 
        overflow-hidden
        flex justify-center items-center
        h-[360px] md:h-[420px] lg:h-[460px]
      "
    >
      {/* BACKGROUND WAVE */}
      <img
        src="/Home/work11.png"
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
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-3xl">

        {/* ICON BOX */}
        <div className="w-14 h-14 bg-lime-400 rounded-md flex items-center justify-center shadow-xl mb-6">
          <img src="/public/Common/logo.png" alt="logo" className="w-7 h-7 object-contain" />
        </div>

        {/* HEADING */}
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
          Let us Bring your Ideas to Life in the Digital World.
        </h2>

        {/* DESCRIPTION */}
        <p className="text-neutral-300 text-sm md:text-base leading-relaxed max-w-2xl px-4">
          No matter which services you choose, we are committed to delivering exceptional
          results that exceed your expectations. Our multidisciplinary team works closely 
          together to ensure seamless collaboration and a unified vision for your digital product.
        </p>

        {/* BUTTON */}
        <button
          className="
            mt-6 bg-lime-400 text-black px-6 py-2 
            rounded-md font-medium hover:bg-lime-500 
            transition text-sm md:text-base
          "
        >
          Start Project
        </button>
      </div>
    </section>
  );
};

export default BringIdeasSection;
