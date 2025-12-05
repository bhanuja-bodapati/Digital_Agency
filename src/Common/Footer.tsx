import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";

const Footer = () => {
  return (
    <footer className="w-full bg-[#0D0D0D] text-white border-t border-[#262626] py-10 px-6">

      {/* TOP ROW */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 pb-6">

        {/* LEFT - Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-lime-400 rounded-md flex items-center justify-center">
            <img src="/public/Common/logo.png" alt="logo" className="w-7 h-7 object-contain" />
          </div>
          <span className="text-lg font-semibold">SquareUp</span>
        </div>

        {/* RIGHT - Menu Center Aligned */}
        <nav className="flex flex-wrap justify-center gap-6 text-[13px] text-neutral-300">
          <Link to="/HeroSection" className="hover:text-white">Home</Link>
          <Link to="/ServicesHeader" className="hover:text-white">Services</Link>
          <Link to="/OurWorksHeader" className="hover:text-white">Works</Link>
          <Link to="/ProcessHeader" className="hover:text-white">Process</Link>
          <Link to="/AboutHeader" className="hover:text-white">AboutUs</Link>
          <Link to="/CareerHeader" className="hover:text-white">Careers</Link>
          <Link to="/ContactHeader" className="hover:text-white">Contact</Link>
        </nav>

        {/* RIGHT - Social Icons */}
        <div className="flex items-center gap-4">
          <span className="text-neutral-300 text-[13px]">Stay Connected</span>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-neutral-800 border border-neutral-700 rounded-md flex items-center justify-center hover:bg-neutral-700 transition">
              <FaFacebookF className="text-lime-400 text-sm" />
            </div>

            <div className="w-8 h-8 bg-neutral-800 border border-neutral-700 rounded-md flex items-center justify-center hover:bg-neutral-700 transition">
              <FaTwitter className="text-lime-400 text-sm" />
            </div>

            <div className="w-8 h-8 bg-neutral-800 border border-neutral-700 rounded-md flex items-center justify-center hover:bg-neutral-700 transition">
              <FaLinkedinIn className="text-lime-400 text-sm" />
            </div>
          </div>
        </div>

      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto border-t border-[#262626] pt-6"></div>

      {/* CONTACT ROW */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pt-4">

        {/* Contact Info */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 text-[13px] text-neutral-300">
          <div className="flex items-center gap-2">
            <FaEnvelope className="text-lime-400 text-sm" />
            <span>hello@squareup.com</span>
          </div>

          <div className="flex items-center gap-2">
            <FaPhoneAlt className="text-lime-400 text-sm" />
            <span>+91 91813 23 2309</span>
          </div>

          <div className="flex items-center gap-2">
            <IoLocationSharp className="text-lime-400 text-sm" />
            <span>Somewhere in the World</span>
          </div>
        </div>

        {/* Copyright */}
        <p className="text-[12px] text-neutral-500">© 2023 SquareUp. All rights reserved.</p>
      </div>

    </footer>
  );
};

export default Footer;
