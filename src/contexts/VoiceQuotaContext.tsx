"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { toast } from "sonner";

const QUOTA_LIMIT_SECONDS = 180; // 3 minutes
const RESET_PERIOD_MS = 24 * 60 * 60 * 1000; // 24 hours
const STORAGE_KEY = 'acmevoice_voice_quota';

interface QuotaData {
    totalUsageSeconds: number;
    lastResetTimestamp: number;
}

interface VoiceQuotaContextType {
    incrementUsage: (seconds: number) => void;
    getRemainingSeconds: () => number;
    hasQuota: () => boolean;
    isHydrated: boolean;
    quotaLimitSeconds: number;
}

const VoiceQuotaContext = createContext<VoiceQuotaContextType | undefined>(undefined);

export const VoiceQuotaProvider = ({ children }: { children: ReactNode }) => {
    const [quotaData, setQuotaData] = useState<QuotaData>({
        totalUsageSeconds: 0,
        lastResetTimestamp: Date.now(),
    });
    const [isHydrated, setIsHydrated] = useState(false);
    const [warned30s, setWarned30s] = useState(false);

    // Initial load function
    const loadQuota = useCallback(() => {
        try {
            const now = Date.now();
            const saved = localStorage.getItem(STORAGE_KEY);

            if (saved) {
                const parsed: QuotaData = JSON.parse(saved);

                // Reset if 24h passed OR if clock skew detected (now is before last reset)
                if (now - parsed.lastResetTimestamp > RESET_PERIOD_MS || now < parsed.lastResetTimestamp) {
                    const newData = { totalUsageSeconds: 0, lastResetTimestamp: now };
                    setQuotaData(newData);
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
                } else {
                    setQuotaData(parsed);
                }
            } else {
                const initialData = { totalUsageSeconds: 0, lastResetTimestamp: now };
                setQuotaData(initialData);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
            }
        } catch (e) {
            console.error('[VoiceQuota] Storage access failed, using session-only quota', e);
            // Fallback: we still have the default state from useState
        } finally {
            setIsHydrated(true);
        }
    }, []);

    // Load from localStorage on mount
    useEffect(() => {
        loadQuota();

        // Listen for changes from other tabs
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === STORAGE_KEY && e.newValue) {
                try {
                    const parsed: QuotaData = JSON.parse(e.newValue);
                    setQuotaData(parsed);
                } catch (e) {
                    console.error('[VoiceQuota] Failed to sync storage change', e);
                }
            }
        };

        // Safety timeout to ensure isHydrated becomes true even if loadQuota hangs
        const timeout = setTimeout(() => setIsHydrated(true), 2000);

        window.addEventListener('storage', handleStorageChange);
        return () => {
            clearTimeout(timeout);
            window.removeEventListener('storage', handleStorageChange);
        };
    }, [loadQuota]);

    const incrementUsage = useCallback((seconds: number) => {
        setQuotaData((prev) => {
            const newUsage = Math.min(prev.totalUsageSeconds + seconds, QUOTA_LIMIT_SECONDS);
            const newData = {
                ...prev,
                totalUsageSeconds: newUsage,
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));

            // Check for 30s warning
            const remaining = QUOTA_LIMIT_SECONDS - newUsage;
            if (remaining <= 30 && remaining > 0 && !warned30s) {
                toast.warning("Warning: 30 seconds left in your daily session.");
                setWarned30s(true);
            }

            return newData;
        });
    }, [warned30s]);

    // Reset warned state if usage resets
    useEffect(() => {
        if (quotaData.totalUsageSeconds === 0) {
            setWarned30s(false);
        }
    }, [quotaData.totalUsageSeconds]);

    const getRemainingSeconds = useCallback(() => {
        return Math.max(0, QUOTA_LIMIT_SECONDS - quotaData.totalUsageSeconds);
    }, [quotaData.totalUsageSeconds]);

    const hasQuota = useCallback(() => {
        if (!isHydrated) return false;
        return quotaData.totalUsageSeconds < QUOTA_LIMIT_SECONDS;
    }, [quotaData.totalUsageSeconds, isHydrated]);

    return (
        <VoiceQuotaContext.Provider value={{
            incrementUsage,
            getRemainingSeconds,
            hasQuota,
            isHydrated,
            quotaLimitSeconds: QUOTA_LIMIT_SECONDS
        }}>
            {children}
        </VoiceQuotaContext.Provider>
    );
};

export const useVoiceQuota = () => {
    const context = useContext(VoiceQuotaContext);
    if (context === undefined) {
        throw new Error('useVoiceQuota must be used within a VoiceQuotaProvider');
    }
    return context;
};
