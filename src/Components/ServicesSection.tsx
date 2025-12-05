const ServicesSection = () => {
  return (
    <section className="w-full bg-[#0D0D0D] text-white border-l border-r border-b border-[#262626] relative">

      {/* ================= TOP BANNER ================= */}
      <div className="relative w-full h-[260px] md:h-[320px] lg:h-[360px] overflow-hidden">

        {/* Grid Background
        <div
          className="absolute inset-0 bg-repeat opacity-80"
          style={{ backgroundImage: "url('/Common/grid.png')" }}
        ></div> */}

        {/* Main Banner Image */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/Home/service1.png"
            className="w-full h-full object-cover mix-blend-screen opacity-90"
            alt="services wave"
          />

          {/* Green gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(0deg, rgba(172,255,36,0.2), rgba(172,255,36,0.2))",
              mixBlendMode: "color",
            }}
          ></div>
        </div>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/45"></div>

        {/* Title area */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Our Services</h2>
          <p className="text-neutral-300 max-w-2xl text-sm md:text-base leading-relaxed">
            Transform your brand with our innovative digital solutions that
            captivate and engage your audience.
          </p>
        </div>
      </div>

      {/* ================= SERVICES GRID ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#262626]">

        {/* ==== CARD 1 ==== */}
        <div className="px-10 py-16 flex flex-col gap-6 border-r border-[#262626]">

          {/* ICON */}
          <div className="w-16 h-16 rounded-xl bg-[#0D0D0D] border border-[#1f1f1f] relative flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-lime-400/20 to-transparent opacity-50"></div>
            <img src="/Home/icon1.png" className="relative h-8" alt="design" />
          </div>

          <h3 className="text-xl font-semibold">Design</h3>

          <p className="text-neutral-300 text-sm leading-relaxed">
            At Squareup, our design team is passionate about creating stunning, user-centric designs that captivate your audience and elevate your brand. We believe that great design is not just about aesthetics; it's about creating seamless and intuitive user experiences.
          </p>

          <button className="mt-4 w-full bg-[#1A1A1A] border border-[#333] text-white text-sm py-3 rounded-md hover:bg-[#222] transition">
            Learn More
          </button>
        </div>

        {/* ==== CARD 2 ==== */}
        <div className="px-10 py-16 flex flex-col gap-6 border-r border-[#262626]">

          <div className="w-16 h-16 rounded-xl bg-[#0D0D0D] border border-[#1f1f1f] relative flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-lime-400/20 to-transparent opacity-50"></div>
            <img src="/Home/icon2.png" className="relative h-8" alt="engineering" />
          </div>

          <h3 className="text-xl font-semibold">Engineering</h3>

          <p className="text-neutral-300 text-sm leading-relaxed">
            Our engineering team combines technical expertise with a passion for innovation to build robust and scalable digital solutions. We leverage the latest technologies and best practices to deliver high-performance applications tailored to your specific needs.
          </p>

          <button className="mt-4 w-full bg-[#1A1A1A] border border-[#333] text-white text-sm py-3 rounded-md hover:bg-[#222] transition">
            Learn More
          </button>
        </div>

        {/* ==== CARD 3 ==== */}
        <div className="px-10 py-16 flex flex-col gap-6">

          <div className="w-16 h-16 rounded-xl bg-[#0D0D0D] border border-[#1f1f1f] relative flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-lime-400/20 to-transparent opacity-50"></div>
            <img src="/Home/icon3.png" className="relative h-8" alt="project mgmt" />
          </div>

          <h3 className="text-xl font-semibold">Project Management</h3>

          <p className="text-neutral-300 text-sm leading-relaxed">
            Our experienced project management team ensures that your projects are delivered on time, within budget, and according to your specifications. We follow industry-standard methodologies and employ effective communication and collaboration tools to keep you informed throughout the development process.
          </p>

          <button className="mt-4 w-full bg-[#1A1A1A] border border-[#333] text-white text-sm py-3 rounded-md hover:bg-[#222] transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
