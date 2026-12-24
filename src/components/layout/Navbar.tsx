"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "../ui/LanguageSwitcher";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  // Detect regional prefix
  const regionalPrefix = pathname.startsWith("/ar-sa") ? "/ar-sa" : pathname.startsWith("/en-sa") ? "/en-sa" : "";

  const navItems = [
    { label: "Blogs", path: `${regionalPrefix}/resources` },
    { label: "About Us", path: `${regionalPrefix}/about` },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link href={regionalPrefix || "/"} className="flex items-center">
            <img src="/logo.svg" alt="Acmevoice" className="h-8 md:h-10 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.path}
                className={`relative px-2 py-2 text-base font-medium transition-colors ${isActive(item.path)
                  ? "text-foreground nav-active-underline"
                  : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <LanguageSwitcher />
            <Link
              href={`${regionalPrefix}/contact`}
              className="px-6 py-2.5 rounded-full font-light text-sm transition-all duration-300 hover:scale-105 shimmer-premium"
              style={{
                backgroundColor: 'white',
                color: '#172554', // Darkest blue
                border: '1px solid #172554'
              }}
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-2">
            <LanguageSwitcher />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-border overflow-hidden"
            >
              <div className="py-4 space-y-1">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-4 py-3 text-sm font-medium transition-colors ${isActive(item.path)
                      ? "text-foreground bg-secondary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                      }`}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href={`${regionalPrefix}/contact`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center py-3 rounded-full font-light text-sm transition-all duration-300 shimmer-premium"
                  style={{
                    backgroundColor: 'white',
                    color: '#172554', // Darkest blue
                    border: '1px solid #172554'
                  }}
                >
                  Get Started
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
