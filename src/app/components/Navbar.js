"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowNavbar(false);
        setMenuOpen(false);
      } else {
        setShowNavbar(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`
        fixed top-0 left-0 w-full z-50
        bg-[#FBF6F1]/90 backdrop-blur
        transition-transform duration-500 ease-out
        overflow-x-hidden
        ${showNavbar ? "translate-y-0" : "-translate-y-full"}
      `}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 h-20 flex items-center justify-between">
        
        {/* LOGO */}
        <Link
          href="/"
          className="text-2xl sm:text-3xl md:text-4xl text-[#223614] font-semibold tracking-wide"
        >
          Lilac
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-10">
          <Link href="/blog" className="nav-link">Blog</Link>
          <Link href="/contact" className="nav-link">Contact</Link>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
          className="md:hidden relative w-8 h-8 mr-2 flex items-center justify-center text-[#223614]"
        >
          <span
            className={`
              absolute w-6 h-[2px] bg-current transition-all duration-300
              ${menuOpen ? "rotate-45" : "-translate-y-2"}
            `}
          />
          <span
            className={`
              absolute w-6 h-[2px] bg-current transition-all duration-300
              ${menuOpen ? "opacity-0" : ""}
            `}
          />
          <span
            className={`
              absolute w-6 h-[2px] bg-current transition-all duration-300
              ${menuOpen ? "-rotate-45" : "translate-y-2"}
            `}
          />
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`
          md:hidden overflow-hidden
          transition-all duration-500 ease-out
          ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <nav className="flex flex-col items-center gap-6 py-8 bg-[#FBF6F1]">
          <Link href="/" onClick={() => setMenuOpen(false)} className="mobile-link">
            Home
          </Link>
          <Link href="/blog" onClick={() => setMenuOpen(false)} className="mobile-link">
            Blog
          </Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)} className="mobile-link">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
