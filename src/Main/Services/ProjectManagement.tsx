const ProjectManagement = () => {
  return (
    <section className="w-full bg-black text-white border-l border-r border-[#262626] py-12">

      {/* HEADER WRAPPER */}
      <div className="px-10 lg:px-10 pt-0"> 
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">Project Management</h2>

          <p className="text-neutral-400 text-sm md:text-base leading-relaxed max-w-3xl mt-2">
            Our experienced project management team ensures that your projects are delivered 
            on time, within budget, and according to your specifications. We follow 
            industry-standard methodologies and employ effective communication and 
            collaboration tools to keep you informed throughout the development process.
          </p>

          <button className="mt-4 bg-neutral-900 border border-neutral-700 px-4 py-2 rounded-md text-sm">
            Our project management services include:
          </button>
        </div>
      </div>

      {/* FULL WIDTH DIVIDER */}
      <div className="w-full h-px bg-[#1B1B1B] mb-10"></div>

      {/* ======================================================
          REUSABLE SECTIONS (Just like Design section layout)
      ======================================================= */}
      {[
        {
          title: "Project Planning and Scoping",
          items: [
            { icon: "/Home/pm1.png", text: "Requirements Gathering and Analysis" },
            { icon: "/Home/pm2.png", text: "Project Roadmap and Timeline Development" },
            { icon: "/Home/pm3.png", text: "Resource Allocation and Task Assignment" },
            { icon: "/Home/pm4.png", text: "Risk Assessment and Mitigation Strategies" },
          ],
        },

        {
          title: "Agile Development",
          items: [
            { icon: "/Home/pm5.png", text: "Iterative Development and Sprints" },
            { icon: "/Home/pm6.png", text: "Scrum or Kanban Methodology Implementation" },
            { icon: "/Home/pm7.png", text: "Regular Progress Updates and Demos" },
            { icon: "/Home/pm8.png", text: "Continuous Improvement and Feedback Incorporation" },
          ],
        },

        {
          title: "Quality Assurance and Testing",
          items: [
            { icon: "/Home/pm9.png", text: "Test Planning and Execution" },
            { icon: "/Home/pm10.png", text: "Functional and Usability Testing" },
            { icon: "/Home/pm11.png", text: "Performance and Security Testing" },
            { icon: "/Home/pm12.png", text: "Bug Tracking and Issue Resolution" },
          ],
        },
      ].map((section, secIndex) => (
        <div key={secIndex} className="mb-12">

          {/* LEFT ALIGNED TITLE (same as design section) */}
          <div className="pl-10 lg:pl-10">
            <h3 className="text-[#B3B3B3] mb-3 text-base font-medium">
              {section.title}
            </h3>
          </div>

          {/* GRID ROW WITH PERFECT BORDERS */}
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
                {/* ICON BOX (same glow as design section) */}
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

export default ProjectManagement;
