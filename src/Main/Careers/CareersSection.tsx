const jobs = [
  {
    category: "Design Job Openings",
    items: [
      {
        title: "UI Designer",
        icon: "/Home/career1.png",
        description:
          "Bring your creativity and expertise to our team as a UI Designer. Collaborate with cross-functional teams to craft user-friendly interfaces that elevate the overall digital experience.",
      },
      {
        title: "UX Designer",
        icon: "/Home/career2.png",
        description:
          "Join us as a UX Designer and help us design exceptional user experiences. Conduct user research, analyze insights, and design wireframes and interactive prototypes.",
      },
      {
        title: "Design Head",
        icon: "/Home/career3.png",
        description:
          "Lead our design team as the Design Head and drive the creative vision of our products. Oversee brand-consistent visual experiences and guide designers.",
      },
    ],
  },

  {
    category: "Development Job Openings",
    items: [
      {
        title: "Front-End Developer",
        icon: "/Home/career4.png",
        description:
          "Transform UI/UX wireframes into interactive web interfaces using HTML, CSS, and JavaScript. Collaborate closely with designers and back-end developers.",
      },
      {
        title: "Back-End Developer",
        icon: "/Home/career5.png",
        description:
          "Develop server-side logic, integrate databases, and optimize system performance. Collaborate with front-end developers for seamless experiences.",
      },
      {
        title: "Full Stack Developer",
        icon: "/Home/career6.png",
        description:
          "Take on end-to-end responsibility for full web application development. Combine both front-end and back-end skills for dynamic, responsive systems.",
      },
    ],
  },

  {
    category: "Management Job Openings",
    items: [
      {
        title: "BA Manager",
        icon: "/Home/career7.png",
        description:
          "Lead our business analysis team and drive strategic initiatives. Gather requirements and facilitate communication between stakeholders.",
      },
      {
        title: "Project Manager",
        icon: "/Home/career8.png",
        description:
          "Oversee successful delivery of projects. Manage timelines, communication, and cross-functional coordination.",
      },
      {
        title: "HR Manager",
        icon: "/Home/career9.png",
        description:
          "Lead talent acquisition, employee engagement, and performance management to build a strong and inclusive culture.",
      },
    ],
  },

  {
    category: "QA Job Openings",
    items: [
      {
        title: "QA Tester",
        icon: "/Home/career10.png",
        description:
          "Develop test plans, execute test cases, and document defects to ensure product quality and stability.",
      },
      {
        title: "SQL Tester",
        icon: "/Home/career11.png",
        description:
          "Test and validate database systems, perform structured data testing, and ensure SQL query accuracy.",
      },
      {
        title: "Manual Tester",
        icon: "/Home/career12.png",
        description:
          "Perform comprehensive manual testing, identify issues, and ensure seamless application performance.",
      },
    ],
  },
];

const CareersSection = () => {
  return (
    <section className="w-full bg-black text-white border-l border-r border-[#262626] py-12">

      {/* HEADER */}
      <div className="px-10">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">Current Openings</h2>

          <p className="text-[#B3B3B3] text-sm md:text-base leading-relaxed max-w-3xl mt-2">
            We are always on the lookout for talented individuals who are passionate
            about creating exceptional digital experiences.
          </p>

          <button className="mt-4 bg-neutral-900 border border-neutral-700 px-4 py-2 rounded-md text-sm">
            Explore Opportunities
          </button>
        </div>
      </div>

      {/* Divider Full Width */}
      <div className="w-full h-px bg-[#1B1B1B] mb-10"></div>

      {/* ===== CATEGORY SECTIONS ===== */}
      {jobs.map((section, sIndex) => (
        <div key={sIndex} className="mb-12">

          {/* Category Title (Left aligned like DesignServices) */}
          <div className="pl-10">
            <h3 className="text-[#B3B3B3] mb-3 text-base font-medium">
              {section.category}
            </h3>
          </div>

          {/* GRID (same layout as DesignServices) */}
          <div className="
            w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
            border-t border-[#1E1E1E]
          ">
            {section.items.map((job, index) => (
              <div
                key={index}
                className={`
                  flex flex-col gap-3 p-9
                  border-b border-[#1E1E1E]
                  ${index < section.items.length - 1 ? "lg:border-r" : ""}
                `}
              >

                {/* ICON BOX (same as design services) */}
                <div
                  className="
                    w-14 h-14 rounded-xl bg-[#0D0D0D]
                    border border-[#1F1F1F]
                    relative flex items-center justify-center
                    overflow-hidden
                  "
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-lime-400/20 to-transparent opacity-50"></div>
                  <img src={job.icon} className="relative w-7 h-7" />
                </div>

                {/* TITLE */}
                <h3 className="text-white text-[15px] font-semibold">
                  {job.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="text-[#E0E0E0] text-sm leading-relaxed max-w-[240px]">
                  {job.description}
                </p>

                {/* Apply Button */}
                <button className="
                  mt-2 bg-neutral-900 border border-neutral-700
                  px-3 py-2 rounded-md text-xs text-neutral-300
                  hover:bg-neutral-800 transition
                ">
                  Apply Now
                </button>

              </div>
            ))}
          </div>

        </div>
      ))}

    </section>
  );
};

export default CareersSection;
