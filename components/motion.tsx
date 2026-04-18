'use client';

import { motion, useReducedMotion } from 'motion/react';
import React from 'react';

// Premium Medical Curve
const ease: [number, number, number, number] = [0.4, 0, 0.2, 1];

export function FadeIn({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  priority = false,
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  className?: string;
  priority?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();

  const yOffset = direction === 'up' ? 24 : direction === 'down' ? -24 : 0;
  const xOffset = direction === 'left' ? 24 : direction === 'right' ? -24 : 0;

  const initialFilter = shouldReduceMotion || priority ? 'blur(0px)' : 'blur(4px)';

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: shouldReduceMotion ? 0 : yOffset,
        x: shouldReduceMotion ? 0 : xOffset,
        filter: initialFilter
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        x: 0,
        filter: 'blur(0px)'
      }}
      viewport={priority ? undefined : { once: true, margin: "0px 0px -20% 0px" }}
      animate={priority ? { opacity: 1, y: 0, x: 0, filter: 'blur(0px)' } : undefined}
      transition={{
        duration: 0.6,
        delay,
        ease,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className = '',
  delayChildren = 0.1,
  staggerChildren = 0.1, // Note: 80-120ms requested (using 100ms)
}: {
  children: React.ReactNode;
  className?: string;
  delayChildren?: number;
  staggerChildren?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -20% 0px" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren,
            staggerChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
  yOffset = 24,
}: {
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: {
          opacity: 0,
          y: shouldReduceMotion ? 0 : yOffset,
          filter: shouldReduceMotion ? 'blur(0px)' : 'blur(4px)'
        },
        visible: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: { duration: 0.6, ease }
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ImageReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: shouldReduceMotion ? 1 : 1.03,
        filter: shouldReduceMotion ? 'blur(0px)' : 'blur(4px)'
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)'
      }}
      viewport={{ once: true, margin: "0px 0px -20% 0px" }}
      transition={{
        duration: 0.7,
        delay,
        ease,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
