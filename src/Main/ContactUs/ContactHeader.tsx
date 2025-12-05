const ContactHeader = () => {
  return (
    <section
      className="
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
          backgroundImage:
            "url('/Home/career.png')",
        }}
      ></div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center h-full px-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-3">
          Contact Us
        </h1>

        <p className="text-gray-300 text-sm sm:text-base max-w-2xl">
          Get in touch with us today and let us help you with any questions or
          inquiries you may have.
        </p>
      </div>

    </section>
  );
};

export default ContactHeader;
