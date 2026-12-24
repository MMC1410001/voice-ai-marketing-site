"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface AudioStateContextType {
    isOrbActive: boolean;
    setOrbActive: (active: boolean) => void;
    isIndustryDemoActive: boolean;
    setIndustryDemoActive: (active: boolean) => void;
    activeIndustryColor: string;
    setActiveIndustryColor: (color: string) => void;
}

const AudioStateContext = createContext<AudioStateContextType | undefined>(undefined);

export const AudioStateProvider = ({ children }: { children: ReactNode }) => {
    const [isOrbActive, setOrbActive] = useState(false);
    const [isIndustryDemoActive, setIndustryDemoActive] = useState(false);
    const [activeIndustryColor, setActiveIndustryColor] = useState("hsl(var(--primary))");

    return (
        <AudioStateContext.Provider
            value={{
                isOrbActive,
                setOrbActive,
                isIndustryDemoActive,
                setIndustryDemoActive,
                activeIndustryColor,
                setActiveIndustryColor,
            }}
        >
            {children}
        </AudioStateContext.Provider>
    );
};

export const useAudioState = () => {
    const context = useContext(AudioStateContext);
    if (context === undefined) {
        throw new Error("useAudioState must be used within an AudioStateProvider");
    }
    return context;
};
