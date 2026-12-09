import { useState, useEffect, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { ContextDoc, Message } from '../types/chat';
import { chatApi } from '../services/api';
import { ChatStatus } from '../components/chat/StatusPuppy';

const SESSION_STORAGE_KEY = 'petcare_session_id';

function getOrCreateSessionId(): string {
  if (typeof window === 'undefined') return '';
  try {
    let sid = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!sid) {
      sid = uuidv4();
      sessionStorage.setItem(SESSION_STORAGE_KEY, sid);
    }
    return sid;
  } catch {
    return uuidv4();
  }
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isHistoryLoading, setIsHistoryLoading] = useState(false);
  const [chatStatus, setChatStatus] = useState<ChatStatus>('idle');

  const sessionIdRef = useRef<string>('');
  const streamContentRef = useRef<string>('');

  useEffect(() => {
    const sid = getOrCreateSessionId();
    sessionIdRef.current = sid;
    if (!sid) return;

    let cancelled = false;
    chatApi
      .getHistory(sid)
      .then((history) => {
        if (!cancelled && history && history.length > 0) {
          setMessages(history);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsHistoryLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const simulateStreaming = async (
    fullText: string,
    messageId: string,
    metadata?: {
      intent?: string;
      from_cache?: boolean;
      elapsed_time?: number;
      num_docs?: number;
      context_docs?: ContextDoc[];
      price_data?: string;
      timing?: Record<string, number>;
      standalone_query?: string;
    }
  ) => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || fullText.length <= 60) {
      setMessages((prev) => [
        ...prev,
        {
          id: messageId,
          role: 'assistant',
          content: fullText,
          timestamp: Date.now(),
          ...metadata,
        },
      ]);
      return;
    }

    streamContentRef.current = '';
    const tokens = fullText.split(/(\s+)/);
    const batchSize = 8; // ~4 words + spaces per frame (~18-22fps instead of per-word re-renders)

    setMessages((prev) => [
      ...prev,
      {
        id: messageId,
        role: 'assistant',
        content: '',
        timestamp: Date.now(),
      },
    ]);

    for (let i = 0; i < tokens.length; i += batchSize) {
      await new Promise<void>((resolve) => {
        window.setTimeout(() => {
          window.requestAnimationFrame(() => resolve());
        }, 36);
      });
      streamContentRef.current += tokens.slice(i, i + batchSize).join('');
      const snapshot = streamContentRef.current;

      setMessages((prev) =>
        prev.map((msg) => (msg.id === messageId ? { ...msg, content: snapshot } : msg))
      );
    }

    if (metadata) {
      setMessages((prev) =>
        prev.map((msg) => (msg.id === messageId ? { ...msg, ...metadata } : msg))
      );
    }
  };

  const sendMessage = async (content: string) => {
    const trimmed = content.trim();
    if (!trimmed) return;

    const sid = sessionIdRef.current || getOrCreateSessionId();
    sessionIdRef.current = sid;

    const userMsgId = uuidv4();
    const newUserMsg: Message = {
      id: userMsgId,
      role: 'user',
      content: trimmed,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setIsLoading(true);
    setChatStatus('thinking');

    try {
      const response = await chatApi.sendMessage({
        session_id: sid,
        message: trimmed,
      });

      const botMsgId = uuidv4();
      const botAnswer = response.answer || response.message || '';

      setChatStatus('streaming');
      await simulateStreaming(botAnswer, botMsgId, {
        intent: response.intent,
        from_cache: response.from_cache,
        elapsed_time: response.elapsed_time,
        num_docs: response.num_docs,
        context_docs: response.context_docs,
        price_data: response.price_data,
        timing: response.timing,
        standalone_query: response.standalone_query,
      });
    } catch (error) {
      console.error(error);
      const errorMsgId = uuidv4();
      setMessages((prev) => [
        ...prev,
        {
          id: errorMsgId,
          role: 'assistant',
          content: 'Đã có lỗi xảy ra. Vui lòng thử lại sau.',
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setIsLoading(false);
      setChatStatus('idle');
    }
  };

  const clearChat = () => {
    setMessages([]);
    const newSid = uuidv4();
    sessionIdRef.current = newSid;
    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, newSid);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  };

  return {
    messages,
    isLoading,
    isHistoryLoading,
    sendMessage,
    chatStatus,
    clearChat,
  };
}
