"use client";

import { useEffect } from "react";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google"; // Import fonts to keep consistent look
import "../app/globals.css"; // We need styles even in error state if possible, though nextjs might struggle if build failed. We hope css is statically extracted.
import MaintenanceUI from "@/components/ui/MaintenanceUI";

const manrope = Manrope({
    subsets: ["latin"],
    variable: "--font-manrope",
    display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
    subsets: ["latin"],
    variable: "--font-jakarta",
    display: "swap",
});

// global-error must include html and body tags
export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <html lang="en" className={`${manrope.variable} ${jakarta.variable}`}>
            <body className="font-sans antialiased bg-background text-foreground">
                <MaintenanceUI error={error} reset={reset} />
            </body>
        </html>
    );
}
