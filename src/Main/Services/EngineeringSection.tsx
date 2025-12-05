const EngineeringSection = () => {
  return (
    <section className="w-full bg-black text-white border-l border-r border-[#262626] pb-12">

      {/* GLOBAL WRAPPER FOR HEADER ONLY */}
      <div className="px-10 lg:px-10 pt-0"> 
        {/* 🔥 Reduced spacing: changed pt-12 → pt-8 */}

        {/* ---------------- HEADER ---------------- */}
        <div className="mb-10"> 
          {/* 🔥 Reduced mb-8 → mb-6 */}
          
          <h2 className="text-3xl md:text-4xl font-bold">Engineering</h2>

          <p className="text-neutral-400 text-sm md:text-base leading-relaxed max-w-3xl mt-2">
            Our engineering team combines technical expertise with a passion for innovation  
            to build robust and scalable digital solutions. We leverage the latest technologies  
            and best practices to deliver high-performance applications tailored to your needs.
          </p>

          <button className="mt-4 bg-neutral-900 border border-neutral-700 px-4 py-2 rounded-md text-sm">
            Our engineering services include:
          </button>
        </div>
      </div>

      {/* Divider (FULL WIDTH) */}
      <div className="w-full h-px bg-[#1B1B1B] mb-10"></div>

      {/* ============================ REUSABLE SECTIONS ============================ */}
      {[
        {
          title: "Web Development",
          items: [
            { icon: "/Home/design1.png", text: "Front-End Development (HTML, CSS, JavaScript)" },
            { icon: "/Home/design2.png", text: "Back-End Development (PHP, Python, Ruby)" },
            { icon: "/Home/design3.png", text: "CMS Development (WordPress, Drupal)" },
            { icon: "/Home/design4.png", text: "E-Commerce Development (Magento, Shopify)" }
          ]
        },

        {
          title: "Mobile App Development",
          items: [
            { icon: "/Home/design5.png", text: "Native iOS and Android App Development" },
            { icon: "/Home/design6.png", text: "Cross-Platform Apps (React Native, Flutter)" },
            { icon: "/Home/design7.png", text: "App Prototyping & UI/UX Design Integration" },
            { icon: "/Home/design8.png", text: "App Testing, Deployment & Maintenance" }
          ]
        },

        {
          title: "Custom Software Development",
          items: [
            { icon: "/Home/design9.png", text: "Enterprise Software Development" },
            { icon: "/Home/design10.png", text: "Custom Web Application Development" },
            { icon: "/Home/design11.png", text: "Integration with Third-Party APIs" },
            { icon: "/Home/design12.png", text: "Legacy System Modernization" }
          ]
        }
      ].map((section, secIndex) => (
        <div key={secIndex} className="mb-10">

          {/* Title aligned left */}
          <div className="pl-10 lg:pl-10">
            <h3 className="text-[#B3B3B3] mb-3 text-base font-medium">
              {section.title}
            </h3>
          </div>

          {/* GRID ROW (FULL WIDTH + BORDERS LIKE DESIGN SECTION) */}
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
                  <img src={item.icon} className="relative w-7 h-7" />
                </div>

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

export default EngineeringSection;
