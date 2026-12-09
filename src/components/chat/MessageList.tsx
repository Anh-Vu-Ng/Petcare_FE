'use client';

import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Message } from '../../types/chat';
import { MessageBubble } from './MessageBubble';
import { ChatStatus, StatusPuppy } from './StatusPuppy';

interface MessageListProps {
  messages: Message[];
  chatStatus: ChatStatus;
}

export function MessageList({ messages, chatStatus }: MessageListProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: reduce || chatStatus === 'streaming' ? 'auto' : 'smooth',
    });
  }, [messages, chatStatus, reduce]);

  return (
    <div
      ref={containerRef}
      role="log"
      aria-live="polite"
      aria-relevant="additions text"
      aria-label="Nội dung cuộc trò chuyện tư vấn Petcare"
      className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 bg-surface-ground/60 no-scrollbar"
    >
      <div className="w-full max-w-3xl mx-auto flex flex-col py-2">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        <StatusPuppy status={chatStatus} />
      </div>
    </div>
  );
}
