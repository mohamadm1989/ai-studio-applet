'use client';

import React from 'react';
import { motion } from 'motion/react';

export function Logo({ className = "", isScrolled = false }: { className?: string, isScrolled?: boolean }) {
  return (
    <div className={`flex items-center gap-3 group cursor-pointer ${className}`}>
      <div className="relative flex items-center justify-center w-10 h-10 shrink-0">
        {/* Subtle background glow */}
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-[8px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <svg 
          viewBox="0 0 40 40" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full relative z-10"
        >
          {/* Outer Cathedral Arch (Dom) */}
          <path 
            d="M5 40V20C5 11.7157 11.7157 5 20 5C28.2843 5 35 11.7157 35 20V40" 
            stroke="currentColor" 
            strokeWidth="3.5" 
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-primary transition-all duration-300 group-hover:stroke-primary"
          />
          
          {/* Inner Accent Arch representing doors / sanctuary */}
          <path 
            d="M13 40V22C13 18.134 16.134 15 20 15C23.866 15 27 18.134 27 22V40" 
            stroke="currentColor" 
            strokeWidth="2.5" 
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-[#38bdf8] transition-all duration-500 group-hover:stroke-[#38bdf8]"
            strokeDasharray="40"
            strokeDashoffset="0"
          />
          
          {/* Medical Cross representing Clinic */ /* Adding animate-pulse inside on group hover */}
          <path 
            d="M20 22V32M15 27H25" 
            stroke="currentColor" 
            strokeWidth="3.5" 
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-primary transition-all duration-500 group-hover:text-[#38bdf8]"
          />
        </svg>

        {/* Animated dot on hover */}
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="absolute top-1/2 left-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2 mt-1.5 bg-[#38bdf8] rounded-full blur-[2px]"
        />
      </div>
      <div className="flex flex-col">
        <span className="text-xl font-headline font-bold text-on-surface leading-none tracking-tight transition-colors duration-300">
          Klinik <span className="text-primary group-hover:text-[#38bdf8] transition-colors duration-300">am Dom</span>
        </span>
        <span className="text-[9px] uppercase tracking-[0.2em] text-on-surface-variant font-semibold mt-1.5 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
          Medizinische Exzellenz
        </span>
      </div>
    </div>
  );
}
