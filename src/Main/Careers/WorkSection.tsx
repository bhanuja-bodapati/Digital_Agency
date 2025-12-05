import React from "react";

const WorkSection: React.FC = () => {
  return (
    <section className="w-full bg-black text-white border-l border-r border-[#262626] py-16">

      {/* ===================== TOP CONTENT (STARTING FROM LEFT BORDER) ===================== */}
      <div className="w-full px-10 space-y-4">

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
          Welcome to SquareUp, where talent meets opportunity!
        </h1>

        <p className="text-sm sm:text-base text-[#98989A] leading-relaxed max-w-3xl">
          At SquareUp, we believe that the success of our agency lies in the talent, passion,
          and dedication of our team members. We are a digital product agency that thrives on
          innovation, creativity, and collaboration. If you're ready to make a difference and
          contribute to cutting-edge projects, we invite you to explore career opportunities with us.
        </p>

        <button className="mt-4 bg-[#1A1A1A] border border-[#333] text-white text-sm px-4 py-2 rounded-md hover:bg-[#222] transition">
          Why Work at SquareUp?
        </button>
      </div>

      {/* ===================== SPACING + DIVIDER ===================== */}
      <div className="w-full border-b border-[#262626] mt-10"></div>

      {/* ===================== FULL WIDTH GRID WITH PERFECT BORDERS ===================== */}
      <div className="w-full border-l border-r border-[#262626] mt-8">

        <div className="grid grid-cols-1 md:grid-cols-2">

          {/* ITEM 1 */}
          <div className="p-10 border-b border-[#262626] md:border-r">
            <h2 className="text-lg md:text-xl text-[#D8FF99] font-semibold">
              Innovative and Impactful Projects
            </h2>
            <div className="border-b border-[#262626] my-4"></div>
            <p className="text-[#98989A] text-sm leading-relaxed">
              At SquareUp, you'll have the opportunity to work on exciting and impactful projects that shape the digital landscape. From designing intuitive user interfaces to developing robust software solutions, you'll be part of a team that creates products that make a difference.
            </p>
          </div>

          {/* ITEM 2 */}
          <div className="p-10 border-b border-[#262626]">
            <h2 className="text-lg md:text-xl text-[#D8FF99] font-semibold">
              Supportive Environment
            </h2>
            <div className="border-b border-[#262626] my-4"></div>
            <p className="text-[#98989A] text-sm leading-relaxed">
              At SquareUp, you'll have the opportunity to work on exciting and impactful projects that shape the digital landscape. From designing intuitive user interfaces to developing robust software solutions, you'll be part of a team that creates products that make a difference.
            </p>
          </div>

          {/* ITEM 3 */}
          <div className="p-10 border-b border-[#262626] md:border-r">
            <h2 className="text-lg md:text-xl text-[#D8FF99] font-semibold">
              Continuous Learning and Growth
            </h2>
            <div className="border-b border-[#262626] my-4"></div>
            <p className="text-[#98989A] text-sm leading-relaxed">
              We believe in investing in our team's growth and development. We provide opportunities for continuous learning, whether it's through workshops, training programs, or attending industry conferences. At SquareUp, you'll have the chance to expand your skill set and stay up-to-date with the latest trends and technologies.
            </p>
          </div>

          {/* ITEM 4 */}
          <div className="p-10 border-b border-[#262626]">
            <h2 className="text-lg md:text-xl text-[#D8FF99] font-semibold">
              Challenging and Rewarding Work
            </h2>
            <div className="border-b border-[#262626] my-4"></div>
            <p className="text-[#98989A] text-sm leading-relaxed">
              Our projects are challenging, but the rewards are even greater. We tackle complex problems and push ourselves to deliver innovative solutions. You'll be empowered to take ownership of your work, make a real impact, and see your ideas come to life.
            </p>
          </div>

        </div>
      </div>

      {/* BOTTOM DIVIDER */}
      <div className="w-full border-b border-[#262626] mt-8"></div>

    </section>
  );
};

export default WorkSection;
