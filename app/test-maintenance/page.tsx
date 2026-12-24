"use client";

import MaintenanceUI from "@/components/ui/MaintenanceUI";

export default function TestMaintenancePage() {
    // Simulate the props passed to the error component
    return (
        <MaintenanceUI
            error={new Error("This is a test of the maintenance page.") as Error & { digest?: string }}
            reset={() => console.log("Reset clicked")}
        />
    );
}
