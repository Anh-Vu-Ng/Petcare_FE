'use client';

import React, { useEffect, useRef } from 'react';
import QRCode from 'react-qr-code';
import { toast } from 'sonner';
import { AVAILABLE_SERVICES, BookingDetail } from '../../types/booking';
import { PassSuccessPawBadge } from '../pet/PetIllustrations';
import {
  Copy,
  Printer,
  PlusCircle,
  MessageSquare,
  Calendar,
  Clock,
  User,
  X,
  ShieldCheck,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { EASE_OUT, FAST_EXIT } from '../../utils/motion';

interface BookingConfirmationModalProps {
  booking: BookingDetail | null;
  isOpen: boolean;
  onClose: () => void;
  onNewBooking: () => void;
  onSwitchToChat: () => void;
}

function getCorridorDotColor(serviceId?: string, serviceName?: string): string {
  const found = AVAILABLE_SERVICES.find(
    (s) => s.id === serviceId || s.name === serviceName
  );
  if (found?.category === 'medical') return 'bg-corridor-medical';
  if (found?.category === 'hotel') return 'bg-corridor-hotel';
  return 'bg-corridor-spa';
}

export function BookingConfirmationModal({
  booking,
  isOpen,
  onClose,
  onNewBooking,
  onSwitchToChat,
}: BookingConfirmationModalProps) {
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen || !booking) return;

    const previousFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reducedMotion) {
      const styles = getComputedStyle(document.documentElement);
      const colors = [
        styles.getPropertyValue('--accent-collar').trim() || '#C94607',
        styles.getPropertyValue('--brand-teal').trim() || '#1D5FD6',
        styles.getPropertyValue('--state-success').trim() || '#137347',
        styles.getPropertyValue('--lilac-soft-ink').trim() || '#6236B5',
      ];

      import('canvas-confetti')
        .then(({ default: confetti }) => {
          confetti({
            particleCount: 70,
            spread: 68,
            origin: { y: 0.6 },
            colors,
          });
        })
        .catch(() => {
          // Safe fallback if confetti chunk fails
        });
    }

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocused?.focus();
    };
  }, [isOpen, booking, onClose]);

  const handleCopyCode = () => {
    if (!booking) return;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(booking.booking_code);
      toast.success(`Đã sao chép mã đặt chỗ: ${booking.booking_code}`);
    } else {
      toast.info(`Mã đặt chỗ của bạn: ${booking.booking_code}`);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const petTypeLabel =
    booking?.pet_type === 'dog' ? 'Cún' : booking?.pet_type === 'cat' ? 'Mèo' : 'Thú cưng';

  const isOnlyMedical = Boolean(
    booking &&
      booking.has_quote_only_service &&
      ((booking.services.length === 1 && booking.services[0] === 'medical') ||
        booking.estimated_price <= 0)
  );

  return (
    <AnimatePresence>
      {isOpen && booking && (
        <motion.div
          key="confirmation-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: FAST_EXIT }}
          transition={{ duration: 0.2 }}
          style={reduce ? undefined : { perspective: 1200 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--scrim-bg)] overflow-y-auto overscroll-contain print:bg-white print:p-0 print:static"
        >
          <div className="fixed inset-0 print:hidden" onClick={onClose} aria-hidden="true" />

          <motion.div
            ref={dialogRef}
            initial={reduce ? { opacity: 0, rotateY: 0, scale: 1 } : { opacity: 0, rotateY: -90, scale: 0.96 }}
            animate={
              reduce
                ? { opacity: 1, rotateY: 0, scale: 1, transition: { duration: 0.2 } }
                : {
                    opacity: 1,
                    rotateY: 0,
                    scale: 1,
                    transition: { duration: 0.5, ease: EASE_OUT, delay: 0.06 },
                  }
            }
            exit={
              reduce
                ? { opacity: 0, rotateY: 0, scale: 1, transition: { duration: 0.2 } }
                : {
                    opacity: 0,
                    rotateY: 90,
                    scale: 0.96,
                    transition: { duration: 0.18, ease: 'easeIn' },
                  }
            }
            style={reduce ? undefined : { transformOrigin: 'center center' }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-confirmed-title"
            className="relative w-full max-w-lg clay-card rounded-[28px] shadow-[var(--shadow-modal)] overflow-hidden z-10 my-8 print:my-0 print:shadow-none print:border-none print:transform-none"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Đóng phiếu xác nhận"
              className="absolute top-3.5 right-3.5 z-20 w-11 h-11 rounded-full bg-black/20 hover:bg-black/30 text-white border border-white/30 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white print:hidden"
            >
              <X size={18} aria-hidden="true" />
            </button>

            {/* Trust Cobalt Pass Header */}
            <div className="bg-brand-teal text-brand-teal-on px-6 py-5 text-center border-b border-white/15 print:hidden">
              <div className="flex justify-center mb-2">
                <PassSuccessPawBadge className="w-14 h-14" />
              </div>

              <h2 id="booking-confirmed-title" className="font-display text-lg sm:text-xl font-bold tracking-tight">
                Đặt lịch hẹn thành công
              </h2>
              <p className="text-xs text-brand-teal-muted mt-1">
                Hệ thống đã ghi nhận lịch hẹn chăm sóc thú cưng của bạn
              </p>
            </div>

            {/* Printable Digital Check-In Pass */}
            <div className="p-5 sm:p-6 space-y-4" id="printable-ticket">
              {/* Brand strip included inside printable area */}
              <div className="flex items-center justify-between border-b border-rim pb-3">
                <div>
                  <span className="font-display text-xs font-bold tracking-wide text-ink-slate uppercase block">
                    PETCARE · Phòng Khám &amp; Spa Thú Cưng
                  </span>
                  <span className="text-xs text-ink-secondary">
                    Phiếu hẹn dịch vụ &amp; check-in tại quầy
                  </span>
                </div>
                <span className="text-xs font-mono tabular-nums text-ink-secondary">
                  {booking.booking_date}
                </span>
              </div>

              {/* Booking Code */}
              <div className="bg-surface-subtle/75 rounded-[20px] p-4 flex items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold text-ink-secondary uppercase tracking-wider block">
                    Mã đặt chỗ
                  </span>
                  <span className="text-lg sm:text-2xl font-bold text-ink-slate font-mono tabular-nums tracking-wide">
                    {booking.booking_code}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="flex items-center gap-1.5 min-h-10 px-4 py-2 bg-surface-pure hover:bg-surface-hover text-ink-slate border-2 border-clay rounded-full shadow-[var(--shadow-clay-soft)] text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring print:hidden"
                >
                  <Copy size={14} aria-hidden="true" />
                  <span>Sao chép</span>
                </button>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 bg-surface-subtle/55 rounded-[18px]">
                  <span className="text-ink-muted block text-xs mb-0.5">Khách hàng</span>
                  <span className="font-bold text-ink-primary flex items-center gap-1.5 text-sm">
                    <User size={14} className="text-ink-slate" aria-hidden="true" />
                    <span>{booking.customer_name}</span>
                  </span>
                  <span className="font-mono tabular-nums text-ink-secondary text-xs block mt-0.5">
                    {booking.customer_phone}
                  </span>
                </div>

                <div className="p-3.5 bg-surface-subtle/55 rounded-[18px]">
                  <span className="text-ink-muted block text-xs mb-0.5">Bé cưng</span>
                  <span className="font-bold text-ink-primary block text-sm">
                    {booking.pet_name || 'Bé cưng'} ({petTypeLabel})
                  </span>
                  <span className="text-ink-slate font-mono tabular-nums font-semibold text-xs block mt-0.5">
                    Cân nặng: {booking.weight_kg} kg
                  </span>
                </div>

                <div className="p-3.5 bg-surface-subtle/55 rounded-[18px]">
                  <span className="text-ink-muted block text-xs mb-0.5">Thời gian hẹn</span>
                  <span className="font-mono tabular-nums font-bold text-ink-slate flex items-center gap-1.5 text-sm">
                    <Calendar size={14} className="text-ink-muted" aria-hidden="true" />
                    <span>{booking.booking_date}</span>
                  </span>
                  <span className="font-mono tabular-nums font-bold text-ink-primary text-xs flex items-center gap-1.5 mt-0.5">
                    <Clock size={13} className="text-accent-collar-ink" aria-hidden="true" />
                    <span>{booking.booking_time}</span>
                  </span>
                </div>

                <div className="p-3.5 bg-surface-subtle/55 rounded-[18px]">
                  <span className="text-ink-muted block text-xs mb-0.5">Chi phí dự kiến</span>
                  {isOnlyMedical ? (
                    <span className="font-bold text-state-success-ink block text-sm">
                      Bác sĩ báo giá sau
                    </span>
                  ) : (
                    <>
                      <span className="font-mono tabular-nums font-bold text-accent-collar-ink text-base block">
                        {booking.estimated_price.toLocaleString('vi-VN')}đ
                      </span>
                      {booking.has_quote_only_service && (
                        <span className="text-xs text-state-success-ink font-medium block mt-0.5">
                          + Khám bệnh báo giá sau
                        </span>
                      )}
                    </>
                  )}
                  <span className="text-xs text-state-warning-ink font-semibold block mt-0.5">
                    Trạng thái: Chờ duyệt
                  </span>
                </div>
              </div>

              {/* Services */}
              <div className="p-3.5 bg-surface-subtle/55 rounded-[18px]">
                <span className="text-xs font-semibold text-ink-secondary uppercase tracking-wider block mb-2">
                  Dịch vụ đã đăng ký ({booking.service_names.length})
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {booking.service_names.map((sName, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-surface-pure text-ink-primary border border-rim"
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${getCorridorDotColor(booking.services[idx], sName)}`}
                        aria-hidden="true"
                      />
                      <span>{sName}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* QR Check-In Pass */}
              <div className="border-t-2 border-dashed border-strong pt-4 flex items-center justify-between gap-4">
                <div className="space-y-1 max-w-[260px]">
                  <span className="font-display text-sm font-bold text-ink-primary block">
                    Mã QR Check-in Tại Quầy
                  </span>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    Xuất trình mã này cho nhân viên lễ tân khi đưa bé đến phòng khám.
                  </p>
                  <div className="flex items-center gap-1.5 text-xs text-state-success-ink font-semibold pt-1">
                    <ShieldCheck size={14} aria-hidden="true" />
                    <span>Xác thực tự động không cần xếp hàng</span>
                  </div>
                </div>

                <div className="p-2.5 bg-white border-2 border-clay rounded-[16px] flex-shrink-0">
                  <QRCode value={`PETCARE-CHECKIN:${booking.booking_code}`} size={76} level="M" />
                </div>
              </div>
            </div>

            {/* Chunky Clay Pill Actions */}
            <div className="bg-surface-subtle p-4 border-t-2 border-rim flex flex-col sm:flex-row items-center gap-2.5 print:hidden">
              <button
                type="button"
                onClick={handlePrint}
                className="w-full sm:w-auto flex-1 min-h-11 py-2.5 px-4 rounded-full bg-surface-pure hover:bg-surface-hover text-ink-primary border-2 border-clay shadow-[var(--shadow-clay-soft)] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <Printer size={15} aria-hidden="true" />
                <span>In / Lưu Phiếu</span>
              </button>

              <button
                type="button"
                onClick={onNewBooking}
                className="w-full sm:w-auto flex-1 min-h-11 py-2.5 px-4 rounded-full bg-brand-teal hover:bg-brand-teal-hover text-brand-teal-on border-2 border-white/25 shadow-[var(--shadow-clay-blue)] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <PlusCircle size={15} aria-hidden="true" />
                <span>Đặt Thêm Lịch</span>
              </button>

              <button
                type="button"
                onClick={onSwitchToChat}
                className="w-full sm:w-auto flex-1 min-h-11 py-2.5 px-4 rounded-full bg-accent-collar hover:bg-accent-collar-hover text-white border-2 border-white/25 shadow-[var(--shadow-clay-pill)] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <MessageSquare size={15} aria-hidden="true" />
                <span>Chat Với AI</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
