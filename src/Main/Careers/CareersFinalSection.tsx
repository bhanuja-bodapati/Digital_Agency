const CareersFinalSection = () => {
  return (
    <section className="w-full bg-black text-white border-l border-r border-[#262626] py-10">

      {/* WIDE CONTENT WRAPPER */}
      <div className="max-w-7xl mx-auto px-20 space-y-10">

        {/* ================= TOP SECTION ================= */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">

          {/* BIG ICON BOX */}
          <div className="flex items-center justify-center">
            <div
              className="
                w-20 h-20 
                md:w-24 md:h-24 
                bg-lime-400
                rounded-xl
                shadow-[0_0_35px_rgba(172,255,36,0.5)]
                flex items-center justify-center
              "
            >
              <img
                src="/Common/logo.png"
                alt="logo"
                className="w-12 h-12 md:w-14 md:h-14 object-contain"
              />
            </div>
          </div>

          {/* TEXT BLOCK */}
          <div className="flex-1">
            <h2 
              className="text-xl md:text-2xl font-semibold leading-snug"
              style={{ color: "#98989A" }}
            >
              Today, SquareUp Continues to Thrive as a Leading Digital Product Agency…..
            </h2>

            <p
              className="text-sm md:text-base mt-2 leading-relaxed max-w-3xl"
              style={{ color: "#98989A" }}
            >
              Combining the power of design, engineering, and project management to create 
              transformative digital experiences. Join our journey and discover how we can 
              help bring your digital ideas to life.
            </p>
          </div>
        </div>

        {/* ================= BOTTOM FULL-WIDTH BAR ================= */}
        <div
          className="
            bg-[#0D0D0D] 
            border border-neutral-800 
            rounded-md 
            px-6 py-4 
            flex flex-col md:flex-row 
            items-center 
            gap-4
            w-full
          "
        >
          {/* LEFT LABEL */}
          <span className="text-[12px] whitespace-nowrap" style={{ color: "#98989A" }}>
            Welcome to SquareUp
          </span>

          {/* CENTER TEXT BUTTON */}
          <button
            className="
              flex-1
              bg-[#111111]
              border border-neutral-700
              px-4 py-3
              text-center
              rounded-md
              hover:bg-[#161616]
              transition
            "
            style={{ color: "#98989A", fontSize: '12px' }}
          >
            Where Collaboration, Expertise, and Client-Centricity Intersect to Shape  
            the Future of Digital Innovation.
          </button>

          {/* RIGHT BUTTON */}
          <button
            className="
              px-5 py-3 
              bg-lime-400 
              text-black 
              text-xs md:text-sm 
              rounded-md 
              font-semibold 
              hover:bg-lime-500 
              transition 
              whitespace-nowrap
            "
          >
            Start Project
          </button>
        </div>

      </div>
    </section>
  );
};

export default CareersFinalSection;
