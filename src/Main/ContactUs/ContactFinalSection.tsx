const ContactFinalSection = () => {
  return (
    <section className="w-full bg-black text-white border-l border-r border-[#262626] py-12">

      <div className="max-w-7xl mx-auto px-6 space-y-10">

        {/* ===== TOP SECTION ===== */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">

          {/* ICON */}
          <div className="w-16 h-16 bg-lime-400 rounded-xl flex items-center justify-center shrink-0">
            <img src="/public/Common/logo.png" alt="logo" className="w-7 h-7 object-contain" />
          </div>

          {/* TEXT CONTENT */}
          <div>
            <h2 className="text-lg md:text-xl font-semibold">
              Today, SquareUp Continues to Thrive as a Leading Digital Product Agency…..
            </h2>

            <p className="text-neutral-400 text-xs md:text-sm mt-2 leading-relaxed max-w-2xl">
              Combining the power of design, engineering, and project management to create transformative digital experiences. 
              They invite you to join them on their journey and discover how they can help bring your digital ideas to life.
            </p>
          </div>
        </div>

        {/* ===== BOTTOM BAR ===== */}
        <div className="bg-[#0D0D0D] border border-neutral-800 rounded-md px-4 py-3 flex flex-col md:flex-row items-center gap-4">

          {/* LEFT LABEL */}
          <span className="text-[11px] text-neutral-300 whitespace-nowrap">
            Welcome to SquareUp
          </span>

          {/* CENTER TEXT BUTTON — NO ROUNDED BORDER */}
          <button
            className="
              flex-1 
              bg-[#111111] 
              border border-neutral-700 
              px-4 py-2 
              text-[11px] md:text-xs 
              text-neutral-400
              text-center
              hover:bg-[#161616]
              transition
            "
          >
            Where collaboration, Expertise, and Client-Centricity Intersect to Shape the Future of Digital Innovation.
          </button>

          {/* RIGHT BUTTON */}
          <button className="px-4 py-2 bg-lime-400 text-black text-xs rounded-md font-medium hover:bg-lime-500 transition whitespace-nowrap">
            Start Project
          </button>
        </div>

      </div>
    </section>
  );
};

export default ContactFinalSection;
