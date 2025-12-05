const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We begin by thoroughly understanding your business goals, target audience, and project requirements. We conduct in-depth research to gather insights and define project objectives, allowing us to develop a tailored strategy.",
  },
  {
    number: "02",
    title: "Planning and Strategy",
    description:
      "Based on the gathered information, we create a comprehensive project plan and strategy. This includes defining project milestones, timelines, deliverables, and resource allocation. We collaborate closely with you to align our strategy with your vision.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Our expert designers translate the project requirements into captivating visual designs. We create wireframes, mockups, and interactive prototypes to showcase the user interface, user experience, and overall design aesthetics. We iterate on the designs based on your feedback until we achieve the perfect look and feel.",
  },
  {
    number: "04",
    title: "Development",
    description:
      "Once the designs are approved, our skilled development team brings them to life. We use cutting-edge technologies and coding best practices to build robust and scalable digital products. Throughout the development phase, we maintain open lines of communication to keep you updated on progress and address any questions or concerns.",
  },
  {
    number: "05",
    title: "Testing and Quality Assurance",
    description:
      "We conduct rigorous testing to ensure that your digital product functions flawlessly across different devices, browsers, and operating systems. Our quality assurance team meticulously checks for bugs, usability issues, and performance bottlenecks. We strive for a seamless user experience and a high level of reliability.",
  },
  {
    number: "06",
    title: "Deployment and Launch",
    description:
      "When your digital product is thoroughly tested and meets your satisfaction, we prepare for deployment. We handle all the technical aspects of launching your product, ensuring a smooth transition from development to the live environment. We assist with setting up hosting, configuring servers, and managing any required integrations.",
  },
  {
    number: "07",
    title: "Post-Launch Support",
    description:
      "Our commitment to your success doesn't end with the launch. We provide ongoing support and maintenance services to ensure your digital product continues to perform optimally. We offer different support packages based on your needs, including bug fixes, feature enhancements, security updates, and technical support.",
  },
  {
    number: "08",
    title: "Continuous Improvement",
    description:
      "We believe in continuous improvement and strive to optimize your digital product even after launch. We monitor user feedback, analytics, and market trends to identify opportunities for enhancement and growth. We proactively suggest improvements and updates to keep your digital product ahead of the curve.",
  },
];

const ProjectProcess = () => {
  return (
    <section className="w-full bg-black text-white border-l border-r border-[#262626] pb-20">

      {/* HEADER */}
      <div className="px-10 lg:px-10 pt-12 pb-6 border-b border-[#262626]">
        <h2 className="text-sm font-semibold text-neutral-300">At SquareUp</h2>

        <p className="text-neutral-400 text-xs mt-2 leading-relaxed max-w-3xl">
          We follow a structured and collaborative process to ensure the successful delivery
          of exceptional digital products. Our workflow combines industry-best practices
          with a seamless client-centric approach.
        </p>

        <button className="mt-4 text-xs px-4 py-2 bg-neutral-900 border border-neutral-700 rounded-md">
          Here’s an overview of our typical process:
        </button>
      </div>

      {/* GRID (FULL WIDTH + UNBROKEN BORDERS) */}
      <div className="grid grid-cols-1 md:grid-cols-2 w-full border-b border-[#262626]">

        {steps.map((step, index) => {
          const isRightColumn = index % 2 === 1;

          return (
            <div
              key={index}
              className={`
                p-8 
                border-b border-[#262626]

                /* Right column should NOT have right border */
                ${isRightColumn ? "" : "md:border-r border-[#262626]"}
              `}
            >
              {/* NUMBER + TITLE */}
              <div className="flex gap-4 items-start mb-4">
                <span
                  className="text-4xl md:text-5xl font-bold leading-none"
                  style={{ color: "#D8FF99" }}
                >
                  {step.number}
                </span>

                <div className="flex-1">
                  <h3 className="text-sm md:text-base font-normal text-neutral-200">
                    {step.title}
                  </h3>

                  <div className="w-full border-b border-[#262626] mt-2" />
                </div>
              </div>

              {/* DESCRIPTION */}
              <p className="text-[11px] md:text-xs text-neutral-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          );
        })}

      </div>
    </section>
  );
};

export default ProjectProcess;
