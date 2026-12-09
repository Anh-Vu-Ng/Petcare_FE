'use client';

import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export type ChatStatus = 'idle' | 'sending' | 'thinking' | 'streaming';

interface StatusPuppyProps {
  status: ChatStatus;
}

export function StatusPuppy({ status }: StatusPuppyProps) {
  const reduce = useReducedMotion();
  const isSending = status === 'sending';
  const isThinking = status === 'thinking';
  const isStreaming = status === 'streaming';

  return (
    <AnimatePresence>
      {status !== 'idle' && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 4 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="flex items-center gap-3.5 px-4 py-3 rounded-[20px] bg-surface-pure border-2 border-rim clay-tile max-w-max my-2.5 sm:ml-12"
        >
          {/* Theme-aware Claymorphic Shiba Companion */}
          <div className="flex-shrink-0 w-11 h-11 relative">
            <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
              <polygon
                points="14,27 20,8 28,22"
                fill="var(--pet-fur-dog-deep)"
                stroke="var(--pet-outline, #251F3A)"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <polygon points="17,24 20.5,12.5 25,21" fill="var(--pet-blush)" opacity="0.68" />
              <polygon
                points="50,27 44,8 36,22"
                fill="var(--pet-fur-dog-deep)"
                stroke="var(--pet-outline, #251F3A)"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <polygon points="47,24 43.5,12.5 39,21" fill="var(--pet-blush)" opacity="0.68" />

              <ellipse
                cx="32"
                cy="34"
                rx="18"
                ry="16"
                fill="var(--pet-fur-dog)"
                stroke="var(--pet-outline, #251F3A)"
                strokeWidth="1.7"
              />
              <path
                d="M17,36 Q23,28 32,29 Q41,28 47,36 Q43,48 32,49 Q21,48 17,36 Z"
                fill="var(--pet-fur-cream)"
              />

              {isStreaming ? (
                <>
                  <path
                    d="M22,32 Q25,29 28,32"
                    stroke="var(--pet-ink, #1E1B2E)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M36,32 Q39,29 42,32"
                    stroke="var(--pet-ink, #1E1B2E)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                  />
                </>
              ) : (
                <>
                  <circle cx="25" cy="31.5" r="2.3" fill="var(--pet-ink, #1E1B2E)" />
                  <circle cx="24.3" cy="30.8" r="0.7" fill="#FFFFFF" />
                  <circle cx="39" cy="31.5" r="2.3" fill="var(--pet-ink, #1E1B2E)" />
                  <circle cx="38.3" cy="30.8" r="0.7" fill="#FFFFFF" />
                </>
              )}

              <ellipse cx="32" cy="37" rx="2.6" ry="1.8" fill="var(--pet-ink, #1E1B2E)" />
              <path
                d="M28.5,40.5 Q32,43 35.5,40.5"
                stroke="var(--pet-ink, #1E1B2E)"
                strokeWidth="1.7"
                strokeLinecap="round"
                fill="none"
              />

              <path
                d="M20,48 Q32,53 44,48"
                stroke="var(--pet-collar)"
                strokeWidth="3.4"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="32" cy="52" r="2.8" fill="var(--pet-tag)" stroke="#FFFFFF" strokeWidth="1.1" />
            </svg>
          </div>

          <div className="flex flex-col gap-0.5 min-w-0">
            <span className="font-display text-sm font-bold text-ink-primary leading-tight">
              {isSending && 'Đang tiếp nhận câu hỏi...'}
              {isThinking && 'Cún trợ lý đang tra cứu thông tin...'}
              {isStreaming && 'Đang tổng hợp phản hồi...'}
            </span>
            <span className="text-xs text-ink-secondary leading-snug">
              {isSending && 'Petcare đang ghi nhận thông tin cho bé cưng'}
              {isThinking && 'Đang kiểm tra tài liệu chuyên môn và bảng giá'}
              {isStreaming && 'Đang hiển thị chi tiết câu trả lời'}
            </span>

            {isThinking && !reduce && (
              <div className="flex gap-1.5 mt-1" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-brand-teal"
                    animate={{ opacity: [0.35, 1, 0.35] }}
                    transition={{
                      duration: 0.9,
                      repeat: Infinity,
                      delay: i * 0.18,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
