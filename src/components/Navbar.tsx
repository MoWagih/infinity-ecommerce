"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X, Infinity } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full sticky top-0 z-50 bg-[#080c14] border-b border-[#00d2ff]/10 font-sans">
      {/* Desktop */}
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-[17px] tracking-wide text-white">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00d2ff] to-[#0066ff] flex items-center justify-center text-sm font-bold">
            ∞
          </div>
          My<span className="text-[#00d2ff]">Store</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {[
            { href: "/", label: "Home", active: true },
            { href: "/products", label: "Products" },
            { href: "/categories", label: "Categories" },
            { href: "/about", label: "About" },
          ].map(({ href, label, active }) => (
            <Link
              key={href}
              href={href}
              className={`relative px-4 py-1.5 rounded-md text-sm font-medium transition-colors
                ${active
                  ? "text-white after:absolute after:bottom-[-2px] after:left-1/2 after:-translate-x-1/2 after:w-4 after:h-0.5 after:bg-[#00d2ff] after:rounded-full"
                  : "text-white/60 hover:text-white hover:bg-[#00d2ff]/5"
                }`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Desktop Right */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/cart"
            className="flex items-center gap-1.5 text-white/60 hover:text-white text-sm px-3 py-1.5 rounded-md transition-colors"
          >
            <ShoppingBag size={15} />
            Cart
          </Link>

          <div className="w-px h-5 bg-white/10" />

          <Link
            href="/login"
            className="text-sm font-medium text-white/70 hover:text-white border border-white/15 hover:border-[#00d2ff]/40 hover:bg-[#00d2ff]/5 px-4 py-1.5 rounded-lg transition-all"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="text-sm font-semibold text-black bg-[#00d2ff] hover:bg-[#33dcff] px-4 py-2 rounded-lg transition-all hover:-translate-y-px"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-3">
          <Link href="/cart" className="text-white/60 hover:text-white transition-colors">
            <ShoppingBag size={18} />
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="text-white/70 hover:text-white transition-colors p-1"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#080c14] border-t border-[#00d2ff]/8 px-4 pb-4 pt-3 flex flex-col gap-1">
          {[
            { href: "/", label: "Home", active: true },
            { href: "/products", label: "Products" },
            { href: "/categories", label: "Categories" },
            { href: "/about", label: "About" },
          ].map(({ href, label, active }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`px-3 py-2.5 rounded-lg text-sm transition-colors flex items-center justify-between
                ${active ? "bg-[#00d2ff]/7 text-white" : "text-white/60 hover:text-white"}`}
            >
              {label}
              {active && (
                <span className="text-[10px] font-semibold bg-[#00d2ff]/15 text-[#00d2ff] px-2 py-0.5 rounded">
                  Active
                </span>
              )}
            </Link>
          ))}

          <div className="h-px bg-white/7 my-2" />

          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="text-center text-sm font-medium text-white/70 border border-white/15 hover:border-[#00d2ff]/40 py-2.5 rounded-lg transition-all"
            >
              Login
            </Link>
            <Link
              href="/signup"
              onClick={() => setOpen(false)}
              className="text-center text-sm font-semibold text-black bg-[#00d2ff] hover:bg-[#33dcff] py-2.5 rounded-lg transition-all"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}