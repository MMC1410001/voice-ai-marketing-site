"use client";

import { Loader2 } from "lucide-react";

export default function Loading() {
    return (
        <div className="flex h-[100vh] w-full items-center justify-center bg-background/80 backdrop-blur-sm z-[1000] fixed top-0 left-0">
            <div className="flex flex-col items-center gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-sm font-medium text-muted-foreground animate-pulse">Loading experience...</p>
            </div>
        </div>
    );
}
