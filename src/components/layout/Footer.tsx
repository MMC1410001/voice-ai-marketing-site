"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Linkedin, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  const pathname = usePathname();

  // Detect regional prefix
  const regionalPrefix = pathname.startsWith("/ar-sa") ? "/ar-sa" : pathname.startsWith("/en-sa") ? "/en-sa" : "";

  const footerLinks = {
    links: [
      { label: "About Us", path: `${regionalPrefix}/about` },
      { label: "Contact", path: `${regionalPrefix}/contact` }
    ]
  };

  return (
    <footer className="bg-background border-t border-border">
      <div className="container-custom py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-2">
            <Link href={regionalPrefix || "/"} className="flex items-center mb-4">
              <img src="/logo.svg" alt="Acmevoice" className="h-8 w-auto" />
            </Link>
            <p className="text-sm text-muted-foreground mb-4 max-w-sm">
              Transform customer engagement with AI-powered voice agents.
            </p>

            {/* Office Addresses */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6 mt-4">
              <div>
                <p className="text-xs font-semibold text-foreground flex items-center gap-1.5 mb-1.5">
                  Our Office in India <span className="text-base leading-none">🇮🇳</span>
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  C Wing, KAILASH BUSINESS PARK, P2, Park Site Rd, HMPL Surya Nagar, Vikhroli West, Mumbai, Maharashtra 400079
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-foreground flex items-center gap-1.5 mb-1.5">
                  Our Office in Oman <span className="text-base leading-none">🇴🇲</span>
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  As Smayat al Jadidah, Salalah, Dhofar Governorate. Postal Code: 21153
                </p>
              </div>
            </div>

            {/* Social Links */}
            {/* <div className="flex gap-4">
              <a
                href="#"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110 bg-card border border-border hover:border-primary/40 shadow-sm"
              >
                <Linkedin className="w-4 h-4 text-muted-foreground" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110 bg-card border border-border hover:border-primary/40 shadow-sm"
              >
                <Twitter className="w-4 h-4 text-muted-foreground" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110 bg-card border border-border hover:border-primary/40 shadow-sm"
              >
                <Youtube className="w-4 h-4 text-muted-foreground" />
              </a>
            </div> */}
          </div>

          {/* Company */}
          <div className="col-span-2 md:col-span-2">
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.path}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-border"
        >
          <p className="text-sm text-muted-foreground">
            © 2025 Acmevoice. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href={`${regionalPrefix}/privacy`} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href={`${regionalPrefix}/terms`} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
