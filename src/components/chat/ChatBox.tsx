'use client';

import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useChat } from '../../hooks/useChat';
import { EASE_OUT, FAST_EXIT } from '../../utils/motion';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { DogCatWelcomeHero } from '../pet/PetIllustrations';
import { Button } from '../ui/Button';
import {
  MapPin,
  Phone,
  Stethoscope,
  Sparkles,
  RotateCcw,
  CalendarCheck,
  PawPrint,
} from 'lucide-react';

interface ChatBoxProps {
  onOpenBooking?: (serviceId?: string) => void;
}

export function ChatBox({ onOpenBooking }: ChatBoxProps) {
  const { messages, isLoading, sendMessage, chatStatus, clearChat } = useChat();
  const reduce = useReducedMotion();

  const suggestions = [
    {
      title: 'Địa chỉ & Giờ mở cửa',
      desc: 'Xem thông tin địa chỉ phòng khám và khung giờ tiếp đón bé cưng.',
      icon: <MapPin size={18} className="text-brand-teal-ink" aria-hidden="true" />,
      tileBg: 'bg-brand-teal-soft hover:bg-brand-teal-border/45',
      prompt: 'Địa chỉ cửa hàng Petcare ở đâu?',
    },
    {
      title: 'Kênh liên hệ nhanh',
      desc: 'Các kênh liên hệ chính thức với Petcare khi cần hỗ trợ gấp.',
      icon: <Phone size={18} className="text-accent-collar-soft-ink" aria-hidden="true" />,
      tileBg: 'bg-accent-collar-soft hover:bg-accent-collar-soft-border/45',
      prompt: 'Có thể liên hệ với Petcare qua những kênh nào?',
    },
    {
      title: 'Danh mục dịch vụ chăm sóc',
      desc: 'Tổng hợp các dịch vụ tắm spa, cắt tỉa, khám bệnh và lưu trú 24h.',
      icon: <Stethoscope size={18} className="text-state-success-ink" aria-hidden="true" />,
      tileBg: 'bg-state-success-soft hover:bg-state-success-border/45',
      prompt: 'Petcare có các dịch vụ nào?',
    },
    {
      title: 'Bảng giá làm đẹp theo cân nặng',
      desc: 'Tư vấn các dịch vụ làm đẹp cho bé và chi phí tham khảo theo số kg.',
      icon: <Sparkles size={18} className="text-lilac-soft-ink" aria-hidden="true" />,
      tileBg: 'bg-lilac-soft hover:bg-lilac-soft-border/55',
      prompt: 'Tư vấn các dịch vụ làm đẹp cho thú cưng và bảng giá tham khảo theo cân nặng?',
    },
  ];

  return (
    <section
      className={`flex flex-col w-full max-w-5xl mx-auto ${
        messages.length > 0 ? 'h-[calc(100dvh-148px)] min-h-[420px]' : 'h-auto'
      } lg:h-[calc(100dvh-104px)] lg:min-h-[420px] lg:max-h-[820px] clay-card rounded-[28px] overflow-hidden`}
    >
      {/* Soft Pastel Header */}
      <header className="py-2.5 sm:py-3 px-4 sm:px-6 bg-lilac-soft/65 border-b-2 border-rim flex items-center justify-between flex-shrink-0 gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="w-10 h-10 rounded-full bg-surface-pure border-2 border-lilac-soft-border text-lilac-soft-ink flex items-center justify-center flex-shrink-0 shadow-[var(--shadow-clay-soft)]"
            aria-hidden="true"
          >
            <PawPrint size={18} />
          </span>
          <div className="min-w-0">
            {messages.length === 0 ? (
              <h2 className="font-display font-extrabold text-lg text-ink-primary leading-tight">
                Bàn Tư Vấn Petcare
              </h2>
            ) : (
              <h1 className="font-display font-extrabold text-xl sm:text-2xl text-ink-primary leading-tight">
                Bàn Tư Vấn Petcare
              </h1>
            )}
            <p className="text-xs text-ink-secondary mt-0.5 leading-snug">
              Giải đáp sức khỏe chó mèo, tắm spa &amp; chi phí chăm sóc
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          onClick={clearChat}
          disabled={isLoading || messages.length === 0}
          className="px-4 py-2 text-xs"
          title="Xóa lịch sử và bắt đầu cuộc trò chuyện mới"
        >
          <RotateCcw
            size={14}
            className={isLoading ? 'animate-spin motion-reduce:animate-none' : ''}
            aria-hidden="true"
          />
          <span>Làm mới</span>
        </Button>
      </header>

      {/* Conversation Body */}
      <div className="flex-1 min-h-0 overflow-hidden flex flex-col bg-surface-card">
        <AnimatePresence mode="wait" initial={false}>
          {messages.length === 0 ? (
            <motion.div
              key="empty"
              exit={
                reduce
                  ? { opacity: 0, transition: FAST_EXIT }
                  : { opacity: 0, scale: 0.98, y: -8, transition: FAST_EXIT }
              }
              className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-7 py-3 sm:py-3.5 flex flex-col"
            >
              <div className="max-w-3xl w-full mx-auto my-auto space-y-3 sm:space-y-4">
                {/* Open Dog & Cat Companion Welcome (no nested card frame) */}
                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 px-1">
                  <DogCatWelcomeHero className="w-36 h-24 sm:w-40 sm:h-24 flex-shrink-0" />
                  <div className="text-center sm:text-left min-w-0">
                    <h1 className="font-display text-xl sm:text-2xl font-extrabold text-ink-primary leading-snug tracking-[-0.015em] text-balance">
                      Xin chào! Bé cún hay bé mèo hôm nay cần hỗ trợ gì?
                    </h1>
                    <p className="text-sm text-ink-secondary mt-1.5 leading-relaxed text-pretty">
                      Chọn nhanh một chủ đề gợi ý bên dưới hoặc nhập câu hỏi bất kỳ về chăm sóc, spa và khám bệnh thú{'\u00A0'}cưng.
                    </p>
                  </div>
                </div>

                {/* 2x2 Pastel Clay Topic Tiles */}
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: reduce ? 0 : 0.05 } },
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  {suggestions.map((item) => (
                    <motion.button
                      key={item.title}
                      type="button"
                      variants={{
                        hidden: { opacity: 0, y: reduce ? 0 : 10 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: reduce ? 0.14 : 0.24, ease: EASE_OUT },
                        },
                      }}
                      whileTap={reduce ? undefined : { scale: 0.98 }}
                      onClick={() => sendMessage(item.prompt)}
                      className={`flex flex-col text-left p-3.5 rounded-[20px] clay-tile transition-all duration-200 hover:-translate-y-0.5 motion-reduce:transform-none cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card ${item.tileBg}`}
                    >
                      <div className="flex items-center gap-3 mb-1">
                        <span className="w-10 h-10 rounded-full bg-surface-pure shadow-[var(--shadow-clay-soft)] flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-105 motion-reduce:transform-none">
                          {item.icon}
                        </span>
                        <span className="font-display text-sm sm:text-base font-bold text-ink-primary">
                          {item.title}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed line-clamp-2 pl-[52px]">
                        {item.desc}
                      </p>
                    </motion.button>
                  ))}
                </motion.div>

                {/* Quick Jump to Booking */}
                {onOpenBooking && (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t-2 border-divider px-1">
                    <div className="text-xs sm:text-sm text-ink-primary">
                      <span className="font-display font-bold block text-sm sm:text-base">
                        Cần đặt lịch ngay cho bé cưng?
                      </span>
                      <span className="text-ink-secondary">
                        Chọn dịch vụ Tắm Spa, Khám Thú Y hoặc Khách Sạn 24h minh bạch theo cân nặng bé.
                      </span>
                    </div>
                    <Button
                      variant="default"
                      onClick={() => onOpenBooking('bath')}
                      className="self-start sm:self-auto flex-shrink-0"
                    >
                      <CalendarCheck size={16} aria-hidden="true" />
                      <span>Đặt lịch ngay</span>
                    </Button>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: FAST_EXIT }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="flex-1 overflow-hidden flex flex-col"
            >
              <MessageList messages={messages} chatStatus={chatStatus} />
            </motion.div>
          )}
        </AnimatePresence>

        <MessageInput onSendMessage={sendMessage} isLoading={isLoading} />
      </div>
    </section>
  );
}
