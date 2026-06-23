"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { href: "#beranda", label: "Beranda" },
  { href: "#koleksi", label: "Koleksi Mobil" },
  { href: "#keunggulan", label: "Keunggulan" },
  { href: "#tentang", label: "Tentang Kami" },
  { href: "#kontak", label: "Kontak" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      id="main-nav"
      className="bg-surface/80 backdrop-blur-md w-full top-0 sticky z-50 border-b border-outline-variant/30 shadow-sm transition-all duration-300"
    >
      <div className="flex justify-between items-center w-full px-5 md:px-20 max-w-[1440px] mx-auto h-20">
        {/* Logo */}
        <a href="#beranda" className="flex items-center gap-2 group">
          <Image
            src="https://lh3.googleusercontent.com/aida/AP1WRLvERFxezBnNvtFh51Hyh0lFPe7UcOcmPYgSd3T98ecBFK_3kI_eFH8SRATR36Nk6BTCNKCaPzEmsPgsz5Z48lb1599HAEDuhxfNcvuNjRuuVPLZfoo38J1rU4DcDeTvM_xRw1n8SxvaHctZNMqWdZECaaaaFMcDk322XS3HlMucfokqXdMIKaIkX-5ctCfqONEzH-tcfJ7r0qWw_YGPeooF5YvGAL5iq409o_-exQDedvS9ego7g8ZIDL4"
            alt="Luma Space Auto Logo"
            width={40}
            height={40}
            className="object-contain"
          />
          <span
            className="font-semibold text-primary group-hover:opacity-80 transition-opacity"
            style={{ fontFamily: "var(--font-playfair)", fontSize: "24px", lineHeight: "1.4" }}
          >
            Luma Space Auto
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-semibold transition-colors text-[12px] tracking-[0.1em] uppercase ${
                i === 0
                  ? "text-primary font-bold border-b-2 border-primary pb-1"
                  : "text-on-surface-variant hover:text-primary hover:opacity-80"
              }`}
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a
            href="https://wa.me/62851941828"
            rel="noopener"
            target="_blank"
            className="bg-secondary text-on-primary px-6 py-3 rounded hover:bg-secondary/90 transition-colors font-semibold flex items-center gap-2 active:scale-95 duration-150 ease-in-out text-[16px]"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            <span>Hubungi Kami</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          id="mobile-menu-btn"
          className="md:hidden text-on-surface p-2 cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <span className="material-symbols-outlined">
            {mobileOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-t border-outline-variant/30 px-5 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-on-surface-variant hover:text-primary transition-colors font-semibold text-[14px] tracking-[0.08em] uppercase py-2"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/62851941828"
            rel="noopener"
            target="_blank"
            className="bg-secondary text-on-primary px-6 py-3 rounded font-semibold flex items-center justify-center gap-2 mt-2"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            <span>Hubungi Kami</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </a>
        </div>
      )}
    </header>
  );
}
