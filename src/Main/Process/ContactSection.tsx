import { useState } from "react";

const ContactSection = () => {
  const [budget, setBudget] = useState(3000);

  // Calculate slider fill percentage
  const percent = ((budget - 1000) / (5000 - 1000)) * 100;

  return (
    <section className="w-full bg-black text-white border-l border-r border-[#262626] pb-20">

      {/* ================= HEADER SECTION ================= */}
      <div className="relative w-full h-[260px] md:h-[300px] overflow-hidden flex items-center justify-center border-b border-[#262626]">

        {/* BACKGROUND IMAGE */}
        <img
          src="/Home/process1.png"
          className="absolute inset-0 w-full h-full object-cover opacity-70 mix-blend-lighten"
        />

        {/* GRID TEXTURE */}
        {/* <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: "url('/grid.png')",
            backgroundRepeat: "repeat",
            backgroundSize: "auto",
          }}
        /> */}

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/60" />

        {/* CONTENT */}
        <div className="relative z-10 text-center px-6">
          <div className="w-12 h-12 bg-lime-400 rounded-md flex items-center justify-center mx-auto mb-4">
            <img src="/public/Common/logo.png" alt="logo" className="w-7 h-7 object-contain" />
          </div>

          <h2 className="text-lg md:text-xl font-semibold">
            Thank you for your Interest in SquareUp.
          </h2>

          <p className="text-neutral-300 text-xs md:text-sm mt-2 max-w-xl mx-auto leading-relaxed">
            We would love to hear from you and discuss how we can help bring your digital ideas
            to life. Here are the different ways you can get in touch with us.
          </p>

          <button className="mt-4 px-5 py-2 bg-lime-400 text-black rounded-md text-sm font-medium hover:bg-lime-500 transition">
            Start Project
          </button>
        </div>
      </div>

      {/* ================= FORM ================= */}
      <div className="max-w-4xl mx-auto px-4 md:px-0 mt-10 space-y-8">

        {/* FULL NAME + EMAIL */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#0D0D0D] border border-neutral-800 rounded-md p-5">
            <label className="text-xs text-neutral-300">Full Name</label>
            <input
              type="text"
              placeholder="Type here"
              className="w-full mt-3 bg-transparent text-sm border-b border-neutral-700 outline-none pb-1 text-neutral-400"
            />
          </div>

          <div className="bg-[#0D0D0D] border border-neutral-800 rounded-md p-5">
            <label className="text-xs text-neutral-300">Email</label>
            <input
              type="email"
              placeholder="Type here"
              className="w-full mt-3 bg-transparent text-sm border-b border-neutral-700 outline-none pb-1 text-neutral-400"
            />
          </div>
        </div>

        {/* WHY CONTACTING */}
        <div className="bg-[#0D0D0D] border border-neutral-800 rounded-md p-5">
          <label className="text-xs text-neutral-300">Why are you contacting us?</label>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4 text-xs text-neutral-400">

            <div className="space-y-3">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-lime-400" />
                Web Design
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-lime-400" />
                Mobile App Design
              </label>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-lime-400" />
                Collaboration
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-lime-400" />
                Others
              </label>
            </div>

          </div>
        </div>

        {/* BUDGET SLIDER */}
        <div className="bg-[#0D0D0D] border border-neutral-800 rounded-md p-5">
          <label className="text-xs text-neutral-300">Your Budget</label>

          <p className="text-[10px] text-neutral-500 mt-1">
            Slide to indicate your budget range
          </p>

          {/* CUSTOM SLIDER */}
          <div className="mt-6 relative">
            <input
              type="range"
              min="1000"
              max="5000"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="
                w-full
                h-1.5
                appearance-none
                bg-neutral-700/50
                rounded-full
                cursor-pointer
              "
              style={{
                background: `linear-gradient(to right, #C6FF4D ${percent}%, #3A3A3A ${percent}%)`,
              }}
            />

            {/* CUSTOM SLIDER THUMB CSS */}
            <style>
              {`
                input[type=range]::-webkit-slider-thumb {
                  appearance: none;
                  height: 16px;
                  width: 16px;
                  border-radius: 50%;
                  background: #ffffff;
                  border: 3px solid #C6FF4D;
                  cursor: pointer;
                  margin-top: -7px;
                }
                input[type=range]::-moz-range-thumb {
                  height: 16px;
                  width: 16px;
                  border-radius: 50%;
                  background: #ffffff;
                  border: 3px solid #C6FF4D;
                  cursor: pointer;
                }
              `}
            </style>
          </div>

          <div className="flex justify-between text-[10px] text-neutral-400 mt-2">
            <span>$1000</span>
            <span>${budget}</span>
            <span>$5000</span>
          </div>
        </div>

        {/* MESSAGE */}
        <div className="bg-[#0D0D0D] border border-neutral-800 rounded-md p-5">
          <label className="text-xs text-neutral-300">Your Message</label>

          <textarea
            rows={4}
            placeholder="Type here"
            className="w-full mt-3 bg-transparent text-sm border-b border-neutral-700 outline-none pb-1 resize-none text-neutral-400"
          ></textarea>
        </div>

        {/* SUBMIT BUTTON */}
        <div className="text-center">
          <button className="px-6 py-2 bg-lime-400 text-black rounded-md text-sm font-medium hover:bg-lime-500 transition">
            Submit
          </button>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;
