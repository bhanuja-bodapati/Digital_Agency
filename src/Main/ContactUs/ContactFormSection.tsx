import { FaEnvelope, FaPhoneAlt, FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";

const ContactForm = () => {
  return (
    <section className="w-full bg-[#0D0D0D] text-white border-l border-r border-[#262626] pt-0 pb-16 font-barlow">

      {/* =================== MAIN BOX (STARTS FROM TOP) =================== */}
      <div className="max-w-5xl mx-auto border-l border-r border-[#262626] border-t">

        {/* =================== TOP CONTACT ROW =================== */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 px-10 py-8 border-b border-[#262626]">

          <div className="flex items-center gap-2 bg-[#1A1A1A] border border-[#262626] px-5 py-2 rounded-md">
            <FaEnvelope className="text-lime-400 text-sm" />
            <span className="text-sm">hello@squareup.com</span>
          </div>

          <div className="flex items-center gap-2 bg-[#1A1A1A] border border-[#262626] px-5 py-2 rounded-md">
            <FaPhoneAlt className="text-lime-400 text-sm" />
            <span className="text-sm">+91 91813 23 2309</span>
          </div>

          <div className="flex items-center gap-2 bg-[#1A1A1A] border border-[#262626] px-5 py-2 rounded-md hover:bg-[#222] transition cursor-pointer">
            <IoLocationSharp className="text-lime-400 text-sm" />
            <span className="text-sm">Get Location</span>
          </div>
        </div>

        {/* =================== FORM FIELDS =================== */}
        <div className="px-10 py-10 space-y-8 border-b border-[#262626]">

          {/* NAME + EMAIL */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#0E0E0E] border border-[#262626] p-5">
              <label className="text-sm text-neutral-300">Full Name</label>
              <input
                type="text"
                placeholder="Type here"
                className="w-full mt-2 bg-transparent border-b border-[#262626] text-sm pb-1 focus:outline-none"
              />
            </div>

            <div className="bg-[#0E0E0E] border border-[#262626] p-5">
              <label className="text-sm text-neutral-300">Email</label>
              <input
                type="email"
                placeholder="Type here"
                className="w-full mt-2 bg-transparent border-b border-[#262626] text-sm pb-1 focus:outline-none"
              />
            </div>
          </div>

          {/* WHY CONTACTING */}
          <div className="bg-[#0E0E0E] border border-[#262626] p-6">
            <p className="text-sm font-semibold mb-4">Why are you contacting us?</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="accent-lime-400" /> Web Design
                </label>

                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="accent-lime-400" /> Mobile App Design
                </label>
              </div>

              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="accent-lime-400" /> Collaboration
                </label>

                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="accent-lime-400" /> Others
                </label>
              </div>
            </div>
          </div>

          {/* BUDGET SLIDER */}
          <div className="bg-[#0E0E0E] border border-[#262626] p-6">
            <p className="text-sm font-semibold">Your Budget</p>
            <p className="text-xs text-neutral-400 mt-1">Slide to indicate your budget range</p>

            <div className="mt-6">
              <input type="range" min="1000" max="5000" defaultValue="3000" className="w-full accent-lime-400" />
              <div className="flex justify-between mt-1 text-xs text-neutral-400">
                <span>$1000</span>
                <span>$5000</span>
              </div>
            </div>
          </div>

          {/* MESSAGE FIELD */}
          <div className="bg-[#0E0E0E] border border-[#262626] p-6">
            <p className="text-sm font-semibold">Your Message</p>
            <textarea
              placeholder="Type here"
              className="w-full h-28 mt-2 bg-transparent border border-[#262626] p-3 text-sm focus:outline-none resize-none"
            ></textarea>
          </div>

          {/* SUBMIT BUTTON */}
          <div className="flex justify-center pt-4">
            <button className="px-10 py-2 bg-lime-400 text-black font-semibold rounded-md hover:bg-lime-300 transition">
              Submit
            </button>
          </div>

        </div>

        {/* =================== BOTTOM AREA =================== */}
        <div className="px-10 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Operating Days */}
          <div className="flex flex-col items-center">
            <p className="text-xs text-neutral-400">Operating Days</p>
            <div className="bg-[#1A1A1A] border border-[#262626] px-4 py-1 rounded-md text-sm mt-2">
              Monday to Friday
            </div>
          </div>

          {/* Spacer */}
          <div></div>

          {/* Social Section */}
          <div className="flex flex-col items-center">
            <p className="text-xs text-neutral-400">Stay Connected</p>

            <div className="flex gap-3 mt-2">
              <div className="w-8 h-8 bg-[#1A1A1A] border border-[#262626] flex items-center justify-center hover:bg-[#222]">
                <FaFacebookF className="text-lime-400 text-sm" />
              </div>

              <div className="w-8 h-8 bg-[#1A1A1A] border border-[#262626] flex items-center justify-center hover:bg-[#222]">
                <FaTwitter className="text-lime-400 text-sm" />
              </div>

              <div className="w-8 h-8 bg-[#1A1A1A] border border-[#262626] flex items-center justify-center hover:bg-[#222]">
                <FaLinkedinIn className="text-lime-400 text-sm" />
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BORDER */}
        <div className="w-full border-b border-[#262626]"></div>

      </div>
    </section>
  );
};

export default ContactForm;
