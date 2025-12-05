import React from "react";

const CareerHeader: React.FC = () => {
  return (
    <section className="
        w-full 
        h-52 sm:h-64 md:h-80 lg:h-96
        relative 
        border-l border-r border-[#262626]
      "
    >


      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/Home/career.png')", // Add your exact image path
        }}
      />

      {/* Subtle Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center 
                      h-full w-full text-center px-4">
        
        <h1 className="text-white font-semibold tracking-wide
                       text-xl sm:text-2xl md:text-3xl lg:text-4xl">
          Join Our Team at SquareUp
        </h1>

        <p className="text-gray-300 mt-2
                      text-xs sm:text-sm md:text-base lg:text-lg max-w-2xl">
          Unlock your potential and join our team of innovators and problem solvers.
        </p>
      </div>
    </section>
  );
};

export default CareerHeader;
