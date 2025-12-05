const TestimonialsSection = () => {
  return (
    <section className="relative w-full bg-black text-white border-l border-r border-b border-[#262626]">

      {/* ------------------ TOP WAVE BACKGROUND ------------------ */}
      <div className="relative w-full h-[220px] overflow-hidden">

        {/* Wave Background */}
        <img
          src="/Home/testnomials.png"
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-lighten"
          alt=""
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Title */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            What our Clients say About us
          </h2>
          <p className="text-neutral-300 max-w-2xl text-sm md:text-base">
            At SquareUp, we take pride in delivering exceptional digital products and services
            that drive success for our clients. Here's what some of our satisfied clients have to say.
          </p>
        </div>
      </div>

      {/* ------------------ TESTIMONIAL GRID ------------------ */}
      <div
        className="
          max-w-7xl mx-auto 
          grid grid-cols-1 md:grid-cols-2 
          border-t border-[#1e1e1e]
        "
      >

        {/* ---------- CARD TEMPLATE APPLIED TO ALL ---------- */}
        {[
          {
            title: "SquareUp has been Instrumental in Transforming our Online Presence.",
            desc: "Their team’s expertise in web development and design resulted in a visually stunning and user-friendly e-commerce platform. Our online sales have skyrocketed.",
            profile: "/Home/profile1.png",
            name: "John Smith",
            role: "CEO of Chic Boutique",
          },
          {
            title: "Working with SquareUp was a breeze.",
            desc: "They understood our vision for a mobile app that streamlined our food delivery service. The app exceeded expectations and users loved the smooth experience.",
            profile: "/Home/profile2.png",
            name: "Sarah Johnson",
            role: "Founder of HungryBites",
          },
          {
            title: "SquareUp developed a comprehensive booking and reservation system.",
            desc: "Their focus on UI/UX and clean integration elevated our event operations dramatically. Our customers love the improved experience.",
            profile: "/Home/profile3.png",
            name: "Mark Thompson",
            role: "CEO of EventMasters",
          },
          {
            title: "ProTech Solutions turned to SquareUp to automate workflow.",
            desc: "The custom software solution boosted productivity and cut down manual effort. Their professionalism is unmatched.",
            profile: "/Home/profile4.png",
            name: "Laura Adams",
            role: "COO of ProTech Solutions",
          },
          {
            title: "A captivating real estate portal designed by SquareUp.",
            desc: "Clean layouts and smooth navigation helped buyers discover listings effortlessly. SquareUp transformed our customer journey.",
            profile: "/Home/profile5.png",
            name: "Michael Anderson",
            role: "Founder of Dream Homes Realty",
          },
          {
            title: "FitLife Tracker wanted a fitness mobile app with tailored plans.",
            desc: "SquareUp built a motivating, easy-to-use fitness system that boosted engagement significantly.",
            profile: "/Home/profile6.png",
            name: "Emily Turner",
            role: "CEO of FitLife Tracker",
          },
        ].map((t, index) => (
          <div
            key={index}
            className={`
              p-10 space-y-6 
              border-b border-[#1e1e1e]
              ${index % 2 === 0 ? "md:border-r" : ""}
            `}
          >
            {/* Title */}
            <h3 className="text-lg font-semibold text-lime-300">
              {t.title}
            </h3>

            {/* Description */}
            <p className="text-neutral-300 leading-relaxed">
              {t.desc}
            </p>

            {/* Profile Row */}
            <div className="flex items-center justify-between pt-4">
              <div className="flex items-center gap-3">
                <img src={t.profile} className="w-10 h-10 rounded-md" />
                <div className="text-sm">
                  <p className="font-medium">{t.name}</p>
                  <p className="text-neutral-400">{t.role}</p>
                </div>
              </div>

              <button className="bg-neutral-800 px-4 py-2 text-sm rounded-md border border-neutral-700 hover:bg-neutral-700 transition">
                Open Website
              </button>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
};

export default TestimonialsSection;
