'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../providers/ThemeProvider';

export function ThemeToggle() {
  const { theme, mounted, toggleTheme } = useTheme();
  const reduce = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const isDark = mounted && theme === 'dark';
  const actionLabel = isDark ? 'Chế độ sáng' : 'Chế độ tối';
  const compactLabel = isDark ? 'Sáng' : 'Tối';
  const tooltipLabel = isDark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối';

  const handleClick = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    const origin = rect
      ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      : undefined;
    toggleTheme(origin);
  };

  return (
    <motion.button
      id="theme-toggle-btn"
      ref={buttonRef}
      type="button"
      onClick={handleClick}
      whileTap={reduce ? undefined : { scale: 0.96 }}
      aria-label={actionLabel}
      title={tooltipLabel}
      className="inline-flex items-center justify-center gap-2 min-h-11 px-3.5 sm:px-4 py-2 rounded-full bg-shell-surface hover:bg-shell-hover border-2 border-shell-border shadow-[var(--shadow-clay-soft)] text-shell-ink text-xs font-semibold transition-all duration-200 cursor-pointer select-none flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-shell-bg"
    >
      <span
        className={`theme-toggle-icon relative w-4 h-4 flex items-center justify-center flex-shrink-0 ${
          isDark ? 'text-toggle-sun' : 'text-toggle-moon'
        }`}
        aria-hidden="true"
      >
        {isDark ? <Sun size={16} strokeWidth={2.3} /> : <Moon size={16} strokeWidth={2.3} />}
      </span>
      <span className="hidden sm:inline-block min-w-[78px] text-center whitespace-nowrap">
        {actionLabel}
      </span>
      <span className="sm:hidden inline-block min-w-[28px] text-center whitespace-nowrap">
        {compactLabel}
      </span>
    </motion.button>
  );
}
