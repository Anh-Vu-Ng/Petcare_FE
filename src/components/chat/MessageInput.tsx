'use client';

import React, { useState, useRef, KeyboardEvent } from 'react';
import { SendHorizontal } from 'lucide-react';
import { cn } from '../../utils/cn';

interface MessageInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

export function MessageInput({ onSendMessage, isLoading }: MessageInputProps) {
  const [content, setContent] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const rafRef = useRef<number | null>(null);

  const handleSend = () => {
    if (content.trim() && !isLoading) {
      onSendMessage(content.trim());
      setContent('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    const el = textareaRef.current;
    if (!el) return;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = requestAnimationFrame(() => {
      el.style.height = 'auto';
      el.style.height = `${Math.min(el.scrollHeight, 144)}px`;
    });
  };

  const canSend = Boolean(content.trim() && !isLoading);

  return (
    <div className="p-2.5 sm:p-3 bg-surface-card border-t-2 border-rim w-full flex-shrink-0">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-end gap-2 bg-surface-pure border-2 border-clay shadow-[var(--shadow-clay-inset)] focus-within:border-control-active-border focus-within:ring-2 focus-within:ring-focus-ring/20 rounded-[26px] pl-4 pr-2 py-2 transition-colors">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Nhắn hỏi Petcare về bé cưng..."
            aria-label="Nhập câu hỏi tư vấn chăm sóc thú cưng"
            className="flex-1 max-h-[144px] min-h-[40px] py-2 bg-transparent resize-none focus:outline-none overflow-y-auto text-ink-primary placeholder-ink-muted text-sm leading-relaxed no-scrollbar"
            rows={1}
            disabled={isLoading}
          />

          <button
            type="button"
            onClick={handleSend}
            disabled={!canSend}
            aria-label="Gửi tin nhắn"
            className={cn(
              'min-h-11 px-4 rounded-full border-2 transition-all duration-200 flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold flex-shrink-0 cursor-pointer active:translate-y-[1px] active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-pure',
              canSend
                ? 'bg-accent-collar hover:bg-accent-collar-hover border-white/25 text-white shadow-[var(--shadow-clay-pill)]'
                : 'bg-surface-subtle text-ink-muted border-rim disabled:opacity-65 disabled:cursor-not-allowed'
            )}
          >
            <span className="hidden sm:inline">Gửi</span>
            <SendHorizontal size={16} aria-hidden="true" />
          </button>
        </div>
        <p className="text-center mt-1.5 text-xs text-ink-muted leading-snug text-pretty">
          Thông tin tư vấn mang tính tham khảo. Với biểu hiện bất thường, vui lòng đặt lịch để bác sĩ thú y thăm khám trực{'\u00A0'}tiếp.
        </p>
      </div>
    </div>
  );
}
