'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Bot, Sparkles, User } from 'lucide-react';
import { sendMessage } from '@/app/actions/ai';

interface Message {
    role: 'user' | 'model';
    content: string;
}

export function ChatAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { role: 'model', content: 'Guten Tag! Ich bin Ihr digitaler Assistent der Klinik am Dom. Wie kann ich Ihnen heute helfen?' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isOpen]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        setInput('');
        const newMessages: Message[] = [...messages, { role: 'user', content: userMessage }];
        setMessages(newMessages);
        setIsLoading(true);

        try {
            // Gemini requires history to start with a 'user' role
            const history = newMessages.slice(0, -1).filter(m => m.role === 'user' || m.role === 'model');
            const firstUserIndex = history.findIndex(m => m.role === 'user');
            const validHistory = firstUserIndex !== -1 ? history.slice(firstUserIndex) : [];

            const response = await sendMessage(userMessage, validHistory);
            setMessages([...newMessages, { role: 'model', content: response }]);
        } catch (error) {
            setMessages([...newMessages, { role: 'model', content: 'Entschuldigung, ich habe momentan technische Schwierigkeiten. Bitte versuchen Sie es später erneut.' }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-[100] font-sans">
            <AnimatePresence>
                {!isOpen && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsOpen(true)}
                        className="w-16 h-16 bg-primary text-on-primary rounded-2xl shadow-[0_20px_50px_rgba(var(--primary-rgb),0.3)] flex items-center justify-center cursor-pointer group relative overflow-hidden boarder-2 border-white/20"
                    >
                        {/* Animated Background Ring */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary via-primary-container to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        {/* Icon with Subtle AI Sparkle */}
                        <div className="relative z-10">
                            <Bot className="w-8 h-8 group-hover:scale-110 transition-transform duration-300" />
                            <Sparkles className="absolute -top-2 -right-2 w-4 h-4 text-secondary scale-0 group-hover:scale-100 transition-transform duration-500 delay-100" />
                        </div>

                        {/* Pulse effect */}
                        <div className="absolute -z-10 w-full h-full bg-primary/30 rounded-2xl animate-ping opacity-20" />
                    </motion.button>
                )}

                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.9, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: 40, scale: 0.9, filter: 'blur(10px)' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="w-[95vw] md:w-[420px] h-[650px] max-h-[85vh] bg-surface-container-lowest/80 border border-white/20 rounded-[2rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col backdrop-blur-2xl"
                    >
                        {/* Header: Premium Aesthetic */}
                        <div className="bg-primary p-6 text-on-primary flex items-center justify-between relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl animate-pulse" />
                            <div className="flex items-center gap-4 relative z-10">
                                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/30">
                                    <Bot className="w-7 h-7 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-xl tracking-tight leading-none">Klinik am Dom</h3>
                                    <div className="flex items-center gap-2 mt-2">
                                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
                                        <span className="text-[11px] uppercase tracking-[0.2em] opacity-80 font-bold">Smart Concierge</span>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="w-10 h-10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-all hover:rotate-90 relative z-10"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div
                            ref={scrollRef}
                            className="flex-grow p-6 overflow-y-auto space-y-6 bg-surface-container-lowest/50 custom-scrollbar"
                        >
                            {messages.map((msg, i) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    key={i}
                                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} items-end gap-2`}
                                >
                                    {msg.role === 'model' && (
                                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <Bot className="w-4 h-4 text-primary" />
                                        </div>
                                    )}
                                    <div
                                        className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'user'
                                            ? 'bg-primary text-on-primary rounded-br-none'
                                            : 'bg-surface-container-low text-on-surface rounded-bl-none border border-outline-variant/10'
                                            }`}
                                    >
                                        {msg.content}
                                    </div>
                                    {msg.role === 'user' && (
                                        <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                                            <User className="w-4 h-4 text-secondary" />
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                            {isLoading && (
                                <div className="flex justify-start items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                                        <Bot className="w-4 h-4 text-primary" />
                                    </div>
                                    <div className="flex gap-1.5 p-4 bg-surface-container-low rounded-2xl rounded-bl-none">
                                        <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                        <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                        <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 border-t border-outline-variant/20 bg-surface-container-lowest">
                            <div className="relative flex items-center gap-2">
                                <input
                                    type="text"
                                    placeholder="Wie kann ich Ihnen helfen?"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                    className="w-full bg-surface-container-low border border-outline-variant/30 rounded-2xl px-5 py-3 pr-12 text-sm focus:outline-none focus:border-primary/50 transition-all font-sans"
                                />
                                <button
                                    disabled={!input.trim() || isLoading}
                                    onClick={handleSend}
                                    className="absolute right-2 p-2 text-primary hover:bg-primary/10 rounded-xl transition-colors disabled:opacity-30"
                                >
                                    <Send className="w-5 h-5" />
                                </button>
                            </div>
                            <p className="text-[10px] text-center text-on-surface-variant/40 mt-3 font-medium uppercase tracking-[0.05em]">
                                UnterstÃ¼tzt durch Gemini AI &bull; Klinik am Dom
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
