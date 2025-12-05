const DesignServices = () => {
  return (
    <section className="w-full bg-black text-white border-l border-r border-[#262626] py-12">

      {/* GLOBAL WRAPPER FOR ALL CONTENT */}
      <div className="px-10 lg:px-10">

        {/* ---------------- HEADER ---------------- */}
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">Design</h2>

          <p className="text-[#B3B3B3] text-sm md:text-base leading-relaxed max-w-3xl mt-2">
            At Squareup, our design team is passionate about creating stunning,
            user-centric designs that captivate your audience and elevate your brand.
            We believe great design is not just about aesthetics; it’s about creating
            seamless and intuitive user experiences.
          </p>

          <button className="mt-4 bg-neutral-900 border border-neutral-700 px-4 py-2 rounded-md text-sm">
            Our design services include:
          </button>
        </div>
      </div>

      {/* Divider Full Width */}
      <div className="w-full h-px bg-[#1B1B1B] mb-10"></div>

      {/* ===================== SECTION LOOP ===================== */}
      {[
        {
          title: "User Experience (UX) Design",
          items: [
            { icon: "/Home/icon8.png", text: "User Research and Persona Development" },
            { icon: "/Home/icon9.png", text: "Information Architecture and Wireframing" },
            { icon: "/Home/icon10.png", text: "Interactive Prototyping and User Testing" },
            { icon: "/Home/icon11.png", text: "UI Design and Visual Branding" },
          ],
        },

        {
          title: "User Interface (UI) Design",
          items: [
            { icon: "/Home/icon12.png", text: "Intuitive and Visually Appealing Interface Design" },
            { icon: "/Home/icon13.png", text: "Custom Iconography and Illustration" },
            { icon: "/Home/icon14.png", text: "Typography and Color Palette Selection" },
            { icon: "/Home/icon15.png", text: "Responsive Design for Various Devices" },
          ],
        },

        {
          title: "Branding and Identity",
          items: [
            { icon: "/Home/icon16.png", text: "Logo Design and Visual Identity Development" },
            { icon: "/Home/icon17.png", text: "Brand Strategy and Positioning" },
            { icon: "/Home/icon18.png", text: "Brand Guidelines and Style Guides" },
            { icon: "/Home/icon19.png", text: "Marketing Collateral Design (Brochures, Cards, etc.)" },
          ],
        },
      ].map((section, sIndex) => (
        <div key={sIndex} className="mb-12">

          {/* Title slightly left aligned */}
          <div className="pl-10 lg:pl-10 pr-0">
            <h3 className="text-[#B3B3B3] mb-3 text-base font-medium">
              {section.title}
            </h3>
          </div>

          {/* GRID rows */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-[#1E1E1E]">

            {section.items.map((item, index) => (
              <div
                key={index}
                className={`
                  flex flex-col gap-3 p-9
                  border-b border-[#1E1E1E]
                  ${index < section.items.length - 1 ? "lg:border-r" : ""}
                `}
              >

                {/* ICON BOX */}
                <div
                  className="
                    w-14 h-14 rounded-xl bg-[#0D0D0D]
                    border border-[#1F1F1F]
                    relative flex items-center justify-center
                    overflow-hidden
                  "
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-lime-400/20 to-transparent opacity-50"></div>
                  <img src={item.icon} className="relative w-6 h-6" />
                </div>

                {/* TEXT */}
                <p className="text-[#E0E0E0] text-sm leading-relaxed max-w-[220px]">
                  {item.text}
                </p>
              </div>
            ))}

          </div>
        </div>
      ))}
    </section>
  );
};

export default DesignServices;
