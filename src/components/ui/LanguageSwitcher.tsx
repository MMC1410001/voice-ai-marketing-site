"use client";

import { usePathname, useRouter } from "next/navigation";
import { Globe, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LanguageSwitcher = () => {
    const pathname = usePathname();
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Strictly show ONLY if on a Saudi regional path
    const isRegionalPath = pathname.startsWith("/en-sa") || pathname.startsWith("/ar-sa");
    const shouldShow = isRegionalPath;

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const isArabic = pathname.startsWith("/ar-sa");

    const languages = [
        { label: "English", code: "en-sa", path: "/en-sa" },
        { label: "Arabic (العربية)", code: "ar-sa", path: "/ar-sa" },
    ];

    const currentLang = isArabic ? languages[1] : languages[0];

    const handleSwitch = (path: string, code: string) => {
        setIsOpen(false);
        const domain = window.location.hostname;

        // Clear any reload guards from previous attempts
        sessionStorage.removeItem('ar-reload-attempt');
        sessionStorage.removeItem('en-reload-attempt');

        // 1. Save region preference
        document.cookie = `preferred-locale=${code}; path=/; max-age=31536000`; // 1 year

        // 2. Determine target path: preserve sub-paths (like /about or /contact)
        const cleanSubPath = pathname.replace(/^\/(en-sa|ar-sa)/, '');
        const targetPath = (cleanSubPath && cleanSubPath !== '/' && !cleanSubPath.startsWith('http')) ? `/${code}${cleanSubPath}` : path;

        // 3. Set translation cookie immediately if switching to Arabic
        if (code === 'ar-sa') {
            const isLocal = domain === 'localhost' || domain === '127.0.0.1';
            document.cookie = `googtrans=/en/ar; path=/;`;
            if (!isLocal) {
                document.cookie = `googtrans=/en/ar; path=/; domain=.${domain};`;
                if (domain.includes('acmevoice.ai')) {
                    document.cookie = `googtrans=/en/ar; path=/; domain=.acmevoice.ai;`;
                }
            }
        } else {
            // Clear translation if switching back to English
            const clearCookie = (name: string) => {
                const domain = window.location.hostname;
                const domainParts = domain.split('.');
                const topLevelDomain = domainParts.slice(-2).join('.');

                const variations = [
                    domain,
                    `.${domain}`,
                    topLevelDomain,
                    `.${topLevelDomain}`
                ];

                variations.forEach(v => {
                    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${v};`;
                });
                document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
            };

            clearCookie('googtrans');
            // Also set to English as a definitive fallback
            document.cookie = "googtrans=/en/en; path=/;";
        }

        // 4. Forced hard-reload navigation
        window.location.href = targetPath;
    };

    if (!shouldShow) return null;

    return (
        <div className="relative notranslate" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-background/50 hover:bg-background/80 transition-all text-xs md:text-sm font-medium"
            >
                <Globe className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary" />
                <span>{currentLang.label}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-2 w-48 rounded-xl border border-border bg-background shadow-xl z-50 overflow-hidden"
                    >
                        <div className="p-1">
                            {languages.map((lang) => (
                                <button
                                    key={lang.code}
                                    onClick={() => handleSwitch(lang.path, lang.code)}
                                    className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-colors ${pathname.startsWith(lang.path)
                                        ? "bg-primary/10 text-primary font-semibold"
                                        : "hover:bg-secondary text-muted-foreground hover:text-foreground"
                                        }`}
                                >
                                    {lang.label}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default LanguageSwitcher;
