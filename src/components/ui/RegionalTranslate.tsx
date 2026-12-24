"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

declare global {
    interface Window {
        googleTranslateElementInit: () => void;
        google: any;
    }
}

export default function RegionalTranslate() {
    const pathname = usePathname();
    const [isTranslating, setIsTranslating] = useState(false);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        // --- RELOAD SAFETY VALVE ---
        const checkReloadLoop = () => {
            const now = Date.now();
            const loopData = JSON.parse(sessionStorage.getItem('translate-loop-check') || '{"count": 0, "last": 0}');

            // Reset if last attempt was more than 30s ago
            if (now - loopData.last > 30000) {
                loopData.count = 0;
            }

            loopData.count++;
            loopData.last = now;
            sessionStorage.setItem('translate-loop-check', JSON.stringify(loopData));

            if (loopData.count > 5) {
                console.error('[RegionalTranslate] Infinite reload loop detected. Stopping.');
                return true;
            }
            return false;
        };

        // --- CRASH PREVENTION MONKEY-PATCH ---
        const nativeRemoveChild = Node.prototype.removeChild;
        Node.prototype.removeChild = function <T extends Node>(child: T): T {
            if (child.parentNode !== this) return child;
            return nativeRemoveChild.call(this, child) as T;
        };

        const getCookie = (name: string) => {
            const value = `; ${document.cookie}`;
            const parts = value.split(`; ${name}=`);
            if (parts.length >= 2) return parts.pop()?.split(';').shift();
            return null;
        };

        // --- RESILIENT TRANSLATION LOGIC ---
        const getAttempts = () => {
            const data = JSON.parse(sessionStorage.getItem('translate-attempts') || '{"count": 0, "lastPath": ""}');
            return data;
        };

        const incrementAttempt = (path: string) => {
            const data = getAttempts();
            if (data.lastPath !== path) {
                data.count = 0; // Reset on path change
            }
            data.count++;
            data.lastPath = path;
            sessionStorage.setItem('translate-attempts', JSON.stringify(data));
        };

        const clearGoogTrans = () => {
            const domain = window.location.hostname;
            const domainParts = domain.split('.');
            const topLevelDomain = domainParts.length > 2 ? domainParts.slice(-2).join('.') : domain;
            const variations = [domain, `.${domain}`, topLevelDomain, `.${topLevelDomain}`, 'acmevoice.ai', '.acmevoice.ai', ''];

            variations.forEach(v => {
                const domainStr = v ? `; domain=${v}` : '';
                document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/ ${domainStr};`;
            });
            document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        };

        const checkStatus = (isInitial: boolean = false) => {
            const currentPath = window.location.pathname;
            const isArSaPath = currentPath.startsWith('/ar-sa');
            const isEnSaPath = currentPath.startsWith('/en-sa');
            const isSaudiPath = isArSaPath || isEnSaPath;

            // --- RTL & DIR MANAGEMENT ---
            if (isArSaPath) {
                if (document.documentElement.dir !== 'rtl') document.documentElement.dir = 'rtl';
                if (document.documentElement.lang !== 'ar') document.documentElement.lang = 'ar';
            } else if (isEnSaPath || !isSaudiPath) {
                if (document.documentElement.dir !== 'ltr') document.documentElement.dir = 'ltr';
                if (document.documentElement.lang !== 'en') document.documentElement.lang = 'en';
            }

            const htmlClass = document.documentElement.className;
            const googleMarkerDetected = htmlClass.includes('translated-');
            const googtrans = getCookie('googtrans');
            const normalizedGoogTrans = googtrans ? decodeURIComponent(googtrans).replace(/\/$/, '') : '';
            const currentlyArabic = normalizedGoogTrans.includes('/ar');
            const currentlyEnglish = normalizedGoogTrans.includes('/en/en') || normalizedGoogTrans === '';

            console.log(`[RegionalTranslate] Path: ${currentPath}, Arabic: ${currentlyArabic}, Marker: ${googleMarkerDetected}`);

            // 1. ALWAYS load script if on ANY Saudi path (to have translation ready)
            if (isSaudiPath && !document.getElementById("google-translate-script")) {
                console.log('[RegionalTranslate] Injecting Google Script');
                window.googleTranslateElementInit = () => {
                    new window.google.translate.TranslateElement(
                        {
                            pageLanguage: "en",
                            includedLanguages: "ar",
                            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
                            autoDisplay: false,
                        },
                        "google_translate_element"
                    );
                };

                const script = document.createElement("script");
                script.id = "google-translate-script";
                script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
                script.async = true;
                document.body.appendChild(script);
            }

            // 2. TRIGGER ARABIC: If on /ar-sa and NOT currently translated to Arabic
            if (isArSaPath && !currentlyArabic && !googleMarkerDetected) {
                const attempts = getAttempts();
                if (attempts.count >= 5 && attempts.lastPath === currentPath) return;

                incrementAttempt(currentPath);
                const domain = window.location.hostname;
                const isLocal = domain === 'localhost' || domain === '127.0.0.1';
                const cookieVal = "googtrans=/en/ar; path=/; SameSite=Lax";

                document.cookie = cookieVal;
                if (!isLocal) {
                    const domainSuffix = domain.includes('acmevoice.ai') ? '.acmevoice.ai' : `.${domain}`;
                    document.cookie = `${cookieVal}; domain=${domainSuffix}`;
                    document.cookie = `${cookieVal}; domain=.acmevoice.ai`;
                }

                console.log('[RegionalTranslate] Forcing Arabic reload');
                window.location.reload();
                return;
            }

            // 3. TRIGGER ENGLISH: If on /en-sa or OTHER path and currently Arabic
            if ((isEnSaPath || !isSaudiPath) && (currentlyArabic || googleMarkerDetected)) {
                console.log('[RegionalTranslate] Cleaning up Arabic for English route');
                clearGoogTrans();
                document.cookie = "googtrans=/en/en; path=/; SameSite=Lax";
                window.location.reload();
                return;
            }

            // 4. Sync locale cookie
            if (isSaudiPath && !getCookie('preferred-locale')) {
                const locale = isArSaPath ? 'ar-sa' : 'en-sa';
                document.cookie = `preferred-locale=${locale}; path=/; max-age=31536000`;
            }
        };

        // Aggressive checks in the first few seconds
        checkStatus(true);
        const interval = setInterval(() => checkStatus(false), 3000);

        // Aggressive hiding for Google UI elements
        const nukeGoogleUI = () => {
            // 1. Force inject a style tag to override EVERYTHING
            if (!document.getElementById('google-translate-hider-style')) {
                const style = document.createElement('style');
                style.id = 'google-translate-hider-style';
                style.innerHTML = `
                    .goog-te-banner-frame, .goog-te-banner, #goog-gt-tt, .goog-te-balloon-frame,
                    .goog-te-gadget, .goog-te-gadget-simple, .goog-te-menu-value,
                    .goog-te-menu-frame, .goog-te-gadget-banner,
                    iframe.goog-te-banner-frame, .goog-tooltip, .goog-tooltip:hover,
                    [id^=":0."], [id^=":1."], [id^=":2."], .goog-te-gadget-icon,
                    img[src*="translate_a"], img[src*="google.com/images/cleardot.gif"],
                    .goog-te-spinner-pos,
                    .goog-logo-link, img.goog-logo-link, .goog-te-gadget img,
                    .goog-te-combo, select.goog-te-combo,
                    .skiptranslate:not(#google_translate_element) > div,
                    .skiptranslate > span,
                    a[href*="translate.google.com"],
                    #google_translate_element,
                    body > .skiptranslate {
                        display: none !important;
                        visibility: hidden !important;
                        opacity: 0 !important;
                        width: 0 !important;
                        height: 0 !important;
                        pointer-events: none !important;
                        position: absolute !important;
                        z-index: -99999 !important;
                        top: -9999px !important;
                        left: -9999px !important;
                    }
                    body { top: 0 !important; position: static !important; }
                    html { margin-top: 0 !important; top: 0 !important; }
                `;
                document.head.appendChild(style);
            }

            // 2. Iterate and hide/nuke specific elements
            const selectors = [
                '.goog-te-banner-frame',
                'iframe[name^="goog"]',
                '.goog-te-gadget-icon',
                '.goog-logo-link',
                'img[src*="translate_a"]'
            ];

            selectors.forEach(selector => {
                document.querySelectorAll(selector).forEach(el => {
                    const htmlEl = el as HTMLElement;
                    // Remove these elements entirely as they are just visual noise
                    if (htmlEl.parentNode) {
                        htmlEl.parentNode.removeChild(htmlEl);
                    }
                });
            });

            // 3. Handle the main container - strict hiding
            const container = document.getElementById('google_translate_element');
            if (container) {
                container.style.display = 'none';
                container.style.visibility = 'hidden';
                container.style.opacity = '0';
                container.style.width = '0';
                container.style.height = '0';
                container.style.overflow = 'hidden';
                container.style.position = 'absolute';
                container.style.zIndex = '-1000';
            }

            // 4. Handle body shift
            if (document.body.style.top !== '0px' && document.body.style.top !== '') {
                document.body.style.setProperty('top', '0px', 'important');
                document.body.style.setProperty('position', 'static', 'important');
            }
        };

        const observer = new MutationObserver(nukeGoogleUI);
        observer.observe(document.documentElement, { attributes: true, childList: true, subtree: true });

        // Initial nuke and high-frequency fallback
        nukeGoogleUI();
        const nukeInterval = setInterval(nukeGoogleUI, 500);

        // Add scroll listeners to catch swipe-triggered reappearance
        window.addEventListener('scroll', nukeGoogleUI, { passive: true });
        window.addEventListener('touchmove', nukeGoogleUI, { passive: true });

        return () => {
            clearInterval(interval);
            clearInterval(nukeInterval);
            observer.disconnect();
            window.removeEventListener('scroll', nukeGoogleUI);
            window.removeEventListener('touchmove', nukeGoogleUI);
            Node.prototype.removeChild = nativeRemoveChild;
        };
    }, [pathname]);

    // --- RENDER ---
    return (
        <div className="google-translate-wrapper" style={{
            position: 'absolute',
            top: '-10000px',
            left: '-10000px',
            width: '1px',
            height: '1px',
            overflow: 'hidden',
            visibility: 'hidden'
        }}>
            {/* 
              We use the ID 'google_translate_element' for the script to attach to.
              Kept in DOM but off-screen.
            */}
            <div id="google_translate_element"></div>

            <style jsx global>{`
                /* Hide the Google Translate floating badge and branding */
                .goog-logo-link, 
                .goog-te-gadget span, 
                .goog-te-gadget div, 
                .goog-te-gadget-icon,
                .goog-te-banner-frame,
                .goog-te-banner,
                #goog-gt-tt, 
                .goog-tooltip,
                .goog-te-balloon-frame,
                .skiptranslate:not(#google_translate_element) {
                    display: none !important;
                    visibility: hidden !important;
                    opacity: 0 !important;
                    pointer-events: none !important;
                }

                /* Hide the gadget icon container specifically */
                .goog-te-gadget-simple {
                    background: none !important;
                    border: none !important;
                    padding: 0 !important;
                    font-size: 0 !important;
                    display: none !important;
                }
                
                /* Target the image directly */
                img[src*="translate_a"], img[src*="google.com/images/cleardot.gif"], img.goog-logo-link {
                    display: none !important;
                    width: 0 !important;
                    height: 0 !important;
                }

                /* Fix Body shift caused by Google Banner */
                body {
                    top: 0 !important;
                    position: static !important;
                }
                
                /* Hide iframes injected by Google */
                iframe.skiptranslate, iframe[name^="goog"] {
                    display: none !important;
                    visibility: hidden !important;
                    width: 0 !important;
                    height: 0 !important;
                    position: absolute !important;
                    z-index: -9999 !important;
                }
                
                /* Ensure notranslate utilities work */
                .notranslate {
                    transform: none !important;
                }
            `}</style>
        </div>
    );
}