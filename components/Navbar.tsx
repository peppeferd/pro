"use client";
import { useState } from "react";
import { Chelsea_Market, Gruppo } from "next/font/google";

const firstFont = Chelsea_Market({
  subsets: ["latin"],
  weight: "400",
});

const secondFont = Gruppo({
  subsets: ["latin"],
  weight: "400",
});
const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <nav className="z-99999 gap-2 flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-conic/decreasing from-violet-700 via-lime-300 to-violet-700 relative transition-all">
      <a
        href="/"
        className="flex items-center gap-2 border border-gray-300 px-3 py-1 rounded-full"
      >
        <h1
          className={`text-xl font-bold text-white ${firstFont.className} text-center`}
        >
          Giuseppe Ferlazzo
        </h1>
      </a>

      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center gap-8">
        <a
          href="/"
          className={`text-sm ${secondFont.className} text-center border border-gray-300 px-3 py-1 rounded-full bg-white text-black hover:bg-gray-700 hover:text-white transition`}
        >
          Home
        </a>
        <a
          href="/about"
          className={`text-sm ${secondFont.className} text-center border border-gray-300 px-3 py-1 rounded-full bg-white text-black hover:bg-gray-700 hover:text-white transition`}
        >
          About
        </a>
        <a
          href="/digital-business-movement"
          className={`text-sm ${secondFont.className} text-center border border-gray-300 px-3 py-1 rounded-full bg-white text-black hover:bg-gray-700 hover:text-white transition`}
        >
          Digital Business Movement
        </a>
        <a
          href="/contact"
          className={`text-sm ${secondFont.className} text-center border border-gray-300 px-3 py-1 rounded-full bg-white text-black hover:bg-gray-700 hover:text-white transition`}
        >
          Contact
        </a>
      </div>

      <button
        onClick={() => (open ? setOpen(false) : setOpen(true))}
        aria-label="Menu"
        className="sm:hidden"
      >
        {/* Menu Icon SVG */}
        <svg
          width="21"
          height="15"
          viewBox="0 0 21 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="21" height="1.5" rx=".75" fill="#000000" />
          <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#000000" />
          <rect x="6" y="13" width="15" height="1.5" rx=".75" fill="#000000" />
        </svg>
      </button>

      {/* Mobile Menu */}
      <div
        className={`${open ? "flex" : "hidden"} absolute top-15 left-0 w-full bg-conic/decreasing from-violet-700 via-lime-300 to-violet-700 shadow-md py-12 flex-col items-start gap-12 px-5 text-sm md:hidden`}
      >
        <a
          href="/"
          className={`block mx-auto text-sm ${secondFont.className} border border-gray-300 px-3 py-1 rounded-full bg-white text-black hover:bg-gray-700 hover:text-white transition`}
        >
          Home
        </a>
        <a
          href="/about"
          className={`block mx-auto text-sm ${secondFont.className} border border-gray-300 px-3 py-1 rounded-full bg-white text-black hover:bg-gray-700 hover:text-white transition`}
        >
          About
        </a>
        <a
          href="/digital-business-movement"
          className={`block mx-auto text-sm ${secondFont.className} border border-gray-300 px-3 py-1 rounded-full bg-white text-black hover:bg-gray-700 hover:text-white transition`}
        >
          Digital Business Movement
        </a>
        <a
          href="/contact"
          className={`block mx-auto text-sm ${secondFont.className} border border-gray-300 px-3 py-1 rounded-full bg-white text-black hover:bg-gray-700 hover:text-white transition`}
        >
          Contact
        </a>
      </div>
    </nav>
  );
};
export default Navbar;
