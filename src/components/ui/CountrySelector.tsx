"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const countries = [
    { code: "+1", flag: "🇺🇸", name: "United States", iso: "US" },
    { code: "+1", flag: "🇨🇦", name: "Canada", iso: "CA" },
    { code: "+44", flag: "🇬🇧", name: "United Kingdom", iso: "GB" },
    { code: "+91", flag: "🇮🇳", name: "India", iso: "IN" },
    { code: "+966", flag: "🇸🇦", name: "Saudi Arabia", iso: "SA" },
    { code: "+971", flag: "🇦🇪", name: "UAE", iso: "AE" },
    { code: "+86", flag: "🇨🇳", name: "China", iso: "CN" },
    { code: "+81", flag: "🇯🇵", name: "Japan", iso: "JP" },
    { code: "+49", flag: "🇩🇪", name: "Germany", iso: "DE" },
    { code: "+33", flag: "🇫🇷", name: "France", iso: "FR" },
    { code: "+39", flag: "🇮🇹", name: "Italy", iso: "IT" },
    { code: "+34", flag: "🇪🇸", name: "Spain", iso: "ES" },
    { code: "+61", flag: "🇦🇺", name: "Australia", iso: "AU" },
    { code: "+20", flag: "🇪🇬", name: "Egypt", iso: "EG" },
    { code: "+65", flag: "🇸🇬", name: "Singapore", iso: "SG" },
    { code: "+60", flag: "🇲🇾", name: "Malaysia", iso: "MY" },
];

interface CountrySelectorProps {
    value: string;
    onChange: (value: string) => void;
    className?: string;
}

const CountrySelector = ({ value, onChange, className = "" }: CountrySelectorProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown on click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Filter countries based on search
    const filteredCountries = countries.filter(country =>
        country.name.toLowerCase().includes(search.toLowerCase()) ||
        country.code.includes(search)
    );

    // Find selected country object
    const selectedCountry = countries.find(c => c.code === value) || countries.find(c => c.code === "+1");

    return (
        <div className={`relative ${className}`} ref={dropdownRef}>
            {/* Trigger Button */}
            <button
                type="button"
                onClick={() => {
                    setIsOpen(!isOpen);
                    setSearch(""); // Reset search on open
                }}
                className="w-full h-full min-w-[100px] px-3 py-3 rounded-xl bg-input border border-border text-foreground text-sm flex items-center justify-between gap-2 focus:outline-none focus:ring-2 focus:ring-primary transition-all hover:bg-accent/5"
            >
                <span className="flex items-center gap-2">
                    <span className="text-xl leading-none">{selectedCountry?.flag}</span>
                    <span>{value}</span>
                </span>
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 5, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 5, scale: 0.95 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                        className="absolute top-full ltr:left-0 rtl:right-0 mt-2 w-[280px] max-w-[calc(100vw-2rem)] max-h-[300px] flex flex-col bg-popover border border-border rounded-xl shadow-xl z-50 overflow-hidden"
                    >
                        {/* Search Bar */}
                        <div className="p-2 border-b border-border sticky top-0 bg-popover z-10">
                            <div className="relative">
                                <Search className="absolute ltr:left-2.5 rtl:right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Search country..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full ltr:pl-9 ltr:pr-3 rtl:pr-9 rtl:pl-3 py-2 rounded-lg bg-muted/50 border-none text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                                    autoFocus
                                />
                            </div>
                        </div>

                        {/* List */}
                        <div className="flex-1 overflow-y-auto p-1 custom-scrollbar">
                            {filteredCountries.length > 0 ? (
                                filteredCountries.map((country) => (
                                    <button
                                        key={`${country.iso}-${country.code}`}
                                        type="button"
                                        onClick={() => {
                                            onChange(country.code);
                                            setIsOpen(false);
                                        }}
                                        className={`w-full px-3 py-2 rounded-lg text-sm flex items-center justify-between transition-colors hover:bg-accent hover:text-accent-foreground ${value === country.code && country.flag === selectedCountry?.flag ? "bg-accent/50 text-accent-foreground" : "text-foreground"
                                            }`}
                                    >
                                        <span className="flex items-center gap-3">
                                            <span className="text-xl leading-none">{country.flag}</span>
                                            <span className="font-medium">{country.name}</span>
                                            <span className="text-muted-foreground">({country.code})</span>
                                        </span>
                                        {value === country.code && country.flag === selectedCountry?.flag && (
                                            <Check className="w-4 h-4 text-primary" />
                                        )}
                                    </button>
                                ))
                            ) : (
                                <div className="p-4 text-center text-sm text-muted-foreground">
                                    No country found
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CountrySelector;
