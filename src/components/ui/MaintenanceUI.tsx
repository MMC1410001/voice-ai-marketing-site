"use client";

import { useEffect } from "react";

interface MaintenanceUIProps {
    error?: Error & { digest?: string };
    reset: () => void;
}

export default function MaintenanceUI({ error, reset }: MaintenanceUIProps) {
    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden p-4 text-center">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0 bg-grid-pattern opacity-5" />

            <div className="z-10 max-w-lg space-y-8 rounded-2xl border border-border bg-card/95 p-8 shadow-2xl backdrop-blur-xl md:p-12">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-destructive">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                </div>

                <div className="space-y-4">
                    <h1 className="text-3xl font-bold tracking-tight">System Under Maintenance</h1>
                    <p className="text-muted-foreground">
                        Our system is currently unavailable or encountering technical difficulties. <br />
                        We are working to restore service as quickly as possible.
                    </p>
                    {error?.digest && (
                        <p className="text-xs text-muted-foreground font-mono bg-muted p-2 rounded">
                            Reference ID: {error.digest}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <button
                        onClick={() => reset()}
                        className="inline-flex items-center justify-center rounded-2xl bg-primary px-8 py-3 text-sm font-medium text-white shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                        Try Again
                    </button>
                    <button
                        onClick={() => window.location.reload()}
                        className="inline-flex items-center justify-center rounded-2xl border border-input bg-transparent px-8 py-3 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                        Reload Page
                    </button>
                </div>
            </div>

            <div className="mt-8 text-sm text-muted-foreground">
                &copy; {new Date().getFullYear()} Acmevoice.
            </div>
        </div>
    );
}
