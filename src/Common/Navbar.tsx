import { useState } from "react";
import { NavLink } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="w-full bg-[#0D0D0D] text-white py-4 border-b border-neutral-800 relative">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6">

          {/* LOGO */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-lime-400 rounded-md flex items-center justify-center">
              <img src="/public/Common/logo.png" alt="logo" className="w-7 h-7 object-contain" />
            </div>
            <span className="text-lg font-semibold">SquareUp</span>
          </div>

          {/* ================= DESKTOP MENU ================= */}
          <div className="hidden md:flex items-center gap-6">

            {/** NAV LINKS */}
            {[
              ["Home", "/HeroSection"],
              ["Services", "/ServicesHeader"],
              ["Works", "/OurWorksHeader"],
              ["Process", "/ProcessHeader"],
              ["About", "/AboutHeader"],
              ["Careers", "/CareerHeader"],
            ].map(([label, path]) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-md text-sm transition 
                  ${isActive ? "bg-neutral-800 text-white" : "text-neutral-300 hover:text-white"}`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* DESKTOP CONTACT BUTTON */}
          <NavLink
            to="/ContactHeader"
            className="hidden md:block bg-lime-400 text-black px-5 py-2 rounded-md font-medium hover:bg-lime-500 transition"
          >
            Contact Us
          </NavLink>

          {/* ================= MOBILE HAMBURGER ================= */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-11 h-11 bg-[#1A1A1A] rounded-lg flex items-center justify-center border border-[#262626]"
          >
            {menuOpen ? (
              <HiX className="text-lime-400 text-2xl" />
            ) : (
              <HiMenuAlt3 className="text-lime-400 text-2xl" />
            )}
          </button>
        </div>

        {/* ================= MOBILE MENU DROPDOWN ================= */}
        {menuOpen && (
          <div className="md:hidden absolute left-0 top-full w-full bg-[#0D0D0D] border-b border-neutral-800 z-50 animate-slideDown">

            <div className="flex flex-col px-6 py-4 space-y-3">

              {[
                ["Home", "/HeroSection"],
                ["Services", "/ServicesHeader"],
                ["Works", "/OurWorksHeader"],
                ["Process", "/ProcessHeader"],
                ["About", "/AboutHeader"],
                ["Careers", "/CareerHeader"],
                ["Contact", "/ContactHeader"],
              ].map(([label, path]) => (
                <NavLink
                  key={path}
                  to={path}
                  onClick={() => setMenuOpen(false)}
                  className="text-neutral-300 hover:text-white py-2 border-b border-neutral-800"
                >
                  {label}
                </NavLink>
              ))}

            </div>
          </div>
        )}
      </nav>

      {/* ================= ANIMATION ================= */}
      <style>
        {`
          @keyframes slideDown {
            from { opacity: 0; transform: translateY(-5px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-slideDown {
            animation: slideDown 0.2s ease-out;
          }
        `}
      </style>
    </>
  );
};

export default Navbar;
