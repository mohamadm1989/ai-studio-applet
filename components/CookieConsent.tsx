'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import { Cookie, X, Check } from 'lucide-react';

export function CookieConsent() {
    const [isVisible, setIsVisible] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        console.log("CookieConsent: Component mounted");
        setMounted(true);
        const consent = localStorage.getItem('cookie-consent');
        console.log("CookieConsent: Local storage value:", consent);
        if (!consent) {
            setIsVisible(true);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookie-consent', 'accepted');
        setIsVisible(false);
    };

    const handleReject = () => {
        localStorage.setItem('cookie-consent', 'rejected');
        setIsVisible(false);
    };

    if (!mounted) return null;

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 50, opacity: 0 }}
                    className="fixed bottom-8 left-8 right-8 md:left-auto md:right-10 md:max-w-md z-[9999]"
                >
                    <div className="bg-surface-container-highest/95 backdrop-blur-2xl border border-outline-variant/40 rounded-3xl p-8 shadow-[0_32px_64px_rgba(0,0,0,0.4)]">
                        <div className="flex items-start gap-5 mb-6">
                            <div className="w-14 h-14 bg-primary/15 rounded-2xl flex items-center justify-center text-primary flex-shrink-0 animate-pulse">
                                <Cookie className="w-8 h-8" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-on-surface tracking-tight">Privatsphäre-Einstellungen</h3>
                                <p className="text-sm text-on-surface-variant font-light leading-relaxed mt-2">
                                    Wir schätzen Ihre Privatsphäre. Wir nutzen Cookies, um die Funktionalität zu verbessern. Mehr Infos in der
                                    <Link href="/datenschutz" className="text-primary hover:underline ml-1 font-medium italic">Datenschutzerklärung</Link>.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-8">
                            <button
                                onClick={handleReject}
                                className="px-5 py-3 rounded-xl border border-outline/30 text-sm font-semibold text-on-surface hover:bg-surface-container-lowest transition-all hover:border-outline duration-300"
                            >
                                Nur Essenzielle
                            </button>
                            <button
                                onClick={handleAccept}
                                className="px-5 py-3 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 group"
                            >
                                <Check className="w-4 h-4 group-hover:scale-125 transition-transform" />
                                Alle Akzeptieren
                            </button>
                        </div>

                        <button
                            onClick={() => setIsVisible(false)}
                            className="absolute top-6 right-6 text-on-surface-variant hover:text-on-surface transition-colors p-1"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
