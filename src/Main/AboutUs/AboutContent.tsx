const AboutContent = () => {
  return (
    <section className="w-full bg-black text-white border-l border-r border-[#262626] py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">About SquareUp</h2>

          <p className="text-neutral-300 text-sm md:text-base leading-relaxed max-w-md">
            SquareUp is a digital product agency that is passionate about crafting
            exceptional digital experiences. We specialize in design, engineering,
            and project management, helping businesses thrive in the digital
            landscape. At SquareUp, we follow a structured and collaborative
            process to ensure the successful delivery of exceptional digital
            products. Our process combines industry best practices, creative
            thinking, and a client-centric approach.
          </p>
        </div>

        {/* RIGHT IMAGE CARD */}
        <div className="w-full">
          <div
            className="
              relative rounded-xl overflow-hidden
              border border-[#262626]
              w-full h-[260px] md:h-[340px] lg:h-[380px]
              bg-[#0A0A0A]
            "
          >
            {/* BACKGROUND SWIRL IMAGE */}
            <img
              src="/Home/about1.png"
              alt="background wave"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
            />

            {/* CUBE BACKGROUND GLOW IMAGE
            <img
              src="/Home/about1.png"
              alt="cube background glow"
              className="absolute inset-0 w-full h-full object-contain opacity-70 mix-blend-screen"
            /> */}

            {/* SMOOTH FADE CROSSHAIR LINES */}
            {/* Vertical line */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div
                className="absolute h-full w-[2px]"
                style={{
                  background:
                    "linear-gradient(to bottom, transparent, rgba(172,255,36,0.45), transparent)",
                }}
              />
            </div>

            {/* Horizontal line */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div
                className="absolute w-full h-[2px]"
                style={{
                  background:
                    "linear-gradient(to right, transparent, rgba(172,255,36,0.45), transparent)",
                }}
              />
            </div>

            {/* CUBE ICON (FRONT ICON) */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="
                  w-20 h-20 md:w-24 md:h-24 
                  rounded-xl 
                  flex items-center justify-center
                  bg-lime-400 shadow-[0_0_35px_rgba(172,255,36,0.5)]
                "
              >
                <img
                  src="/Common/logo.png"
                  alt="cube"
                  className="w-10 h-10 md:w-12 md:h-12"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutContent;
