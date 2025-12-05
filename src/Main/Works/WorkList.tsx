const works = [
  {
    title: "E-Commerce Platform for Fashion Hub",
    tag: "Chic Boutique",
    image: "/Home/work1.png",
    description:
      "A visually engaging e-commerce platform that elevates the shopping experience with intuitive navigation, attractive product showcases, and seamless checkout flow.",
  },
  {
    title: "Mobile App for Food Delivery Service",
    tag: "HungryBites",
    image: "/Home/work2.png",
    description:
      "A high-performance food ordering and delivery app built for speed and convenience with optimized UI, real-time tracking, and secure digital payments.",
  },
  {
    title: "Booking and Reservation System for Event Management",
    tag: "EventMasters",
    image: "/Home/work3.png",
    description:
      "A comprehensive booking and event management platform designed to streamline scheduling, reservations, and event coordination.",
  },
  {
    title: "Creative Software for Workflow Automation",
    tag: "ProTech Solutions",
    image: "/Home/work4.png",
    description:
      "A workflow automation solution built to improve productivity and reduce manual effort using smart dashboards and integrations.",
  },
  {
    title: "Web Portal for Real Estate Listings",
    tag: "DreamHome Realty",
    image: "/Home/work5.png",
    description:
      "A dynamic real estate platform featuring filters, 3D previews, and interactive map-based search to enhance user decision making.",
  },
  {
    title: "Mobile App for Fitness Tracking",
    tag: "FitLife Tracker",
    image: "/Home/work6.png",
    description:
      "A fitness tracking app offering personalized workouts, analytics, and activity monitoring for everyday users.",
  },
  {
    title: "Custom Software for Supply Chain Management",
    tag: "Global Logistics Solutions",
    image: "/Home/work7.png",
    description:
      "A robust supply chain management system designed to automate inventory tracking, warehouse workflows, and delivery coordination.",
  },
  {
    title: "Educational Platform for Online Learning",
    tag: "EduConnect",
    image: "/Home/work8.png",
    description:
      "A modern e-learning portal providing interactive lessons, assessments, and analytics for improved teaching and learning.",
  },
  {
    title: "Mobile App for Travel Planning",
    tag: "WanderWise",
    image: "/Home/work9.png",
    description:
      "A travel planning app with personalized itineraries, destination guides, and integrated booking options.",
  },
  {
    title: "Web Application for Customer Relationship Management",
    tag: "ConnectCRM",
    image: "/Home/work10.png",
    description:
      "A CRM platform with lead management, communication tracking, and analytics to improve customer relationships.",
  },
];

const WorkList = () => {
  return (
    <section className="w-full bg-black text-white border-l border-r border-[#262626] py-12">

      {/* ---------------- HEADER (same layout as Design section) ---------------- */}
      <div className="px-10 lg:px-10 mb-8">
        <h2 className="text-3xl md:text-4xl font-bold">At SquareUp</h2>

        <p className="text-[#B3B3B3] text-sm md:text-base leading-relaxed max-w-3xl mt-2">
          Here are some of the outstanding digital solutions and beautifully crafted 
          products we’ve built for our clients.
        </p>

        <button className="mt-4 bg-neutral-900 border border-neutral-700 px-4 py-2 rounded-md text-sm">
          View more of our works →
        </button>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-[#1B1B1B] mb-10"></div>

      {/* ---------------- GRID (same border system as Design section) ---------------- */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 border-t border-[#1E1E1E]">

        {works.map((item, index) => (
          <div
            key={index}
            className={`
              flex flex-col gap-4 p-9
              border-b border-[#1E1E1E]

              /* LEFT column gets right border */
              ${index % 2 === 0 ? "md:border-r border-[#1E1E1E]" : ""}
            `}
          >

            {/* TITLE + under border */}
            <div className="pb-3 border-b border-[#1E1E1E]">
              <h3 className="text-sm font-semibold">{item.title}</h3>
            </div>

            {/* IMAGE BOX with glow border same as design icons */}
            <div
              className="
                relative rounded-xl bg-[#0D0D0D]
                border border-[#1F1F1F] overflow-hidden
              "
            >
              {/* Glow overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-lime-400/15 to-transparent opacity-40"></div>

              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-auto object-cover relative"
              />

              {/* Arrow Button */}
              <button
                className="
                  absolute bottom-3 right-3 w-8 h-8 flex items-center justify-center
                  bg-neutral-900/80 border border-neutral-700 
                  rounded-md text-lime-400 text-sm
                "
              >
                →
              </button>
            </div>

            {/* TAG */}
            <p className="text-[12px] font-medium text-neutral-300">
              {item.tag}
            </p>

            {/* DESCRIPTION */}
            <p className="text-[12px] text-neutral-500 leading-relaxed max-w-[260px]">
              {item.description}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
};

export default WorkList;
