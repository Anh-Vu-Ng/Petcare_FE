'use client';

import React, { useState } from 'react';
import QRCode from 'react-qr-code';
import { toast } from 'sonner';
import { bookingApi } from '../../services/bookingApi';
import { AVAILABLE_SERVICES, BookingDetail, BookingStatus } from '../../types/booking';
import { LookupCompanionSvg } from '../pet/PetIllustrations';
import {
  Search,
  Calendar,
  Clock,
  CheckCircle2,
  Clock3,
  AlertCircle,
  Copy,
  Loader2,
  XCircle,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { collarFlip, fadeSwap, EASE_OUT, FAST_EXIT } from '../../utils/motion';

function getStatusBadge(status: BookingStatus) {
  switch (status) {
    case 'CONFIRMED':
      return {
        label: 'Đã Xác Nhận',
        className: 'bg-state-success text-white border-state-success-border-solid',
        icon: <CheckCircle2 size={14} aria-hidden="true" />,
      };
    case 'COMPLETED':
      return {
        label: 'Hoàn Tất',
        className: 'bg-black/20 text-white border-white/30',
        icon: <CheckCircle2 size={14} aria-hidden="true" />,
      };
    case 'CANCELLED':
      return {
        label: 'Đã Hủy',
        className: 'bg-state-error text-white border-state-error-border-solid',
        icon: <XCircle size={14} aria-hidden="true" />,
      };
    default:
      return {
        label: 'Chờ Duyệt',
        className: 'bg-state-warning text-white border-state-warning-border-solid',
        icon: <Clock3 size={14} aria-hidden="true" />,
      };
  }
}

export function BookingLookupTab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [results, setResults] = useState<BookingDetail[]>([]);
  const reduce = useReducedMotion();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) {
      toast.error('Vui lòng nhập Mã đặt chỗ (BK-...) hoặc Số điện thoại để tra cứu');
      return;
    }

    setIsLoading(true);
    setHasSearched(true);

    try {
      if (query.toUpperCase().startsWith('BK-')) {
        const detail = await bookingApi.getBookingDetail(query);
        setResults(detail ? [detail] : []);
      } else {
        const list = await bookingApi.searchBookingsByPhone(query);
        setResults(list);
      }
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyCode = (code: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      toast.success(`Đã sao chép mã: ${code}`);
    }
  };

  const renderStatusTimeline = (status: BookingStatus) => {
    if (status === 'CANCELLED') {
      return (
        <div className="py-3.5 px-4 bg-state-error-soft rounded-[16px] border-2 border-state-error-border mb-4 flex items-center gap-2.5 text-xs sm:text-sm text-state-error-ink font-semibold">
          <XCircle size={17} className="flex-shrink-0" aria-hidden="true" />
          <span>Lịch hẹn này đã bị hủy. Bạn có thể đặt lại khung giờ mới bất kỳ lúc nào.</span>
        </div>
      );
    }

    const steps: { key: BookingStatus; label: string; desc: string }[] = [
      { key: 'PENDING', label: 'Đã Tiếp Nhận', desc: 'Đơn chờ xác nhận' },
      { key: 'CONFIRMED', label: 'Đã Duyệt Lịch', desc: 'Đã giữ chỗ cho bé' },
      { key: 'COMPLETED', label: 'Đã Hoàn Tất', desc: 'Dịch vụ hoàn thành' },
    ];

    const getStepIndex = (s: BookingStatus) => {
      switch (s) {
        case 'PENDING':
          return 0;
        case 'CONFIRMED':
          return 1;
        case 'COMPLETED':
          return 2;
        default:
          return 0;
      }
    };

    const currentIndex = getStepIndex(status);
    const fillScale = currentIndex === 0 ? 0 : currentIndex === 1 ? 0.5 : 1;

    return (
      <div className="py-4 px-3 sm:px-4 bg-surface-subtle/75 rounded-[20px] mb-4">
        <span className="text-xs font-semibold text-ink-secondary uppercase tracking-wider block mb-3.5 px-1">
          Tiến trình xử lý đơn
        </span>

        <div className="grid grid-cols-3 gap-1.5 sm:gap-3 relative">
          {/* Fluid Station Rail (aligns cleanly across 320px–1280px) */}
          <div className="absolute top-4 left-[16.66%] right-[16.66%] h-1 bg-rim rounded-full overflow-hidden" aria-hidden="true">
            <div
              className="h-full w-full origin-left bg-state-success transition-transform duration-300 motion-reduce:transition-none"
              style={{ transform: `scaleX(${fillScale})` }}
            />
          </div>

          {steps.map((step, idx) => {
            const isPassed = idx <= currentIndex;
            const isCurrent = idx === currentIndex;

            return (
              <motion.div
                key={step.key}
                initial={{ opacity: 0, scale: reduce ? 1 : 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.22, ease: EASE_OUT, delay: reduce ? 0 : idx * 0.05 }}
                className="flex flex-col items-center text-center z-10 min-w-0 px-0.5"
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-mono tabular-nums font-bold transition-colors border-2 shadow-[var(--shadow-clay-soft)] ${
                    isCurrent
                      ? 'bg-state-success text-white border-white/40 ring-4 ring-state-success/20'
                      : isPassed
                      ? 'bg-state-success text-white border-white/30'
                      : 'bg-surface-pure text-ink-muted border-strong'
                  }`}
                >
                  {isPassed ? <CheckCircle2 size={16} aria-hidden="true" /> : idx + 1}
                </div>
                <span
                  className={`text-xs font-bold mt-2 leading-tight ${
                    isCurrent ? 'text-state-success-ink' : isPassed ? 'text-ink-primary' : 'text-ink-muted'
                  }`}
                >
                  {step.label}
                </span>
                <span className="text-xs text-ink-secondary mt-0.5 leading-tight hidden sm:block">
                  {step.desc}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Clay Search Hero */}
      <section className="clay-card rounded-[28px] p-5 sm:p-7">
        <div className="max-w-xl mx-auto text-center mb-5">
          <h1 className="font-display text-xl sm:text-2xl font-extrabold text-ink-primary tracking-[-0.02em] mb-1.5">
            Tra Cứu Lịch Hẹn Chăm Sóc
          </h1>
          <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
            Nhập Mã đặt chỗ (<span className="font-mono text-ink-slate font-semibold">BK-YYYYMMDD-XXXX</span>) hoặc Số điện thoại để kiểm tra trạng thái phiếu dịch vụ
          </p>
        </div>

        <form onSubmit={handleSearch} className="max-w-xl mx-auto flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-ink-muted">
              <Search size={17} aria-hidden="true" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="VD: BK-20260828-A8F2 hoặc 0987654321..."
              aria-label="Mã đặt chỗ hoặc số điện thoại"
              className="w-full min-h-11 pl-11 pr-4 py-2.5 bg-surface-pure border-2 border-clay rounded-full shadow-[var(--shadow-clay-inset)] text-sm text-ink-primary placeholder-ink-muted focus:outline-none focus:border-control-active-border focus:ring-2 focus:ring-focus-ring/20 transition-colors font-medium"
            />
          </div>

          <motion.button
            type="submit"
            whileTap={reduce ? undefined : { scale: 0.985 }}
            disabled={isLoading}
            className="min-h-11 py-2.5 px-6 rounded-full bg-accent-collar hover:bg-accent-collar-hover border-2 border-white/25 text-white font-semibold text-sm shadow-[var(--shadow-clay-pill)] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:translate-y-[1px] motion-reduce:transform-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card"
          >
            {isLoading ? (
              <Loader2 size={16} className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
            ) : (
              <Search size={16} aria-hidden="true" />
            )}
            <span>Tra cứu</span>
          </motion.button>
        </form>
      </section>

      {/* Results */}
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: reduce ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -4, transition: FAST_EXIT }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="clay-card rounded-[28px] p-12 text-center"
          >
            <Loader2 size={30} className="animate-spin motion-reduce:animate-none text-brand-teal-ink mx-auto mb-3" aria-hidden="true" />
            <p className="text-sm font-semibold text-ink-secondary">Đang tìm kiếm thông tin đơn hẹn...</p>
          </motion.div>
        ) : !hasSearched ? (
          <motion.div
            key="initial"
            initial={{ opacity: 0, y: reduce ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -4, transition: FAST_EXIT }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="clay-card rounded-[28px] p-8 sm:p-10 text-center"
          >
            <LookupCompanionSvg className="w-32 h-24 mx-auto mb-3" />
            <h2 className="font-display text-base sm:text-lg font-extrabold text-ink-primary mb-1.5">
              Kiểm tra lịch hẹn của bé thật nhanh
            </h2>
            <p className="text-xs sm:text-sm text-ink-secondary max-w-md mx-auto leading-relaxed">
              Nhập mã phiếu <span className="font-mono font-semibold text-ink-slate">BK-...</span> hoặc số điện thoại đã đăng ký để xem tiến độ duyệt lịch và mã QR check-in.
            </p>
          </motion.div>
        ) : results.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: reduce ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -4, transition: FAST_EXIT }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="clay-card rounded-[28px] p-8 sm:p-10 text-center"
          >
            <LookupCompanionSvg className="w-32 h-24 mx-auto mb-2" />
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-state-warning-soft text-state-warning-ink border border-state-warning-border text-xs font-semibold mb-3">
              <AlertCircle size={14} aria-hidden="true" />
              <span>Không có kết quả khớp</span>
            </div>
            <h2 className="font-display text-base sm:text-lg font-extrabold text-ink-primary mb-1">
              Không tìm thấy lịch hẹn phù hợp
            </h2>
            <p className="text-xs sm:text-sm text-ink-secondary max-w-md mx-auto leading-relaxed">
              Vui lòng kiểm tra lại Mã đặt chỗ (<span className="font-mono">BK-...</span>) hoặc Số điện thoại bạn đã đăng ký.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: reduce ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -4, transition: FAST_EXIT }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            style={reduce ? undefined : { perspective: 1200 }}
            className="space-y-4"
          >
            {results.map((booking, idx) => {
              const badge = getStatusBadge(booking.status);
              const flipVariants = reduce
                ? fadeSwap
                : {
                    ...collarFlip,
                    visible: {
                      opacity: 1,
                      rotateY: 0,
                      transition: { duration: 0.5, ease: EASE_OUT, delay: Math.min(idx, 4) * 0.08 },
                    },
                  };
              return (
                <motion.article
                  key={booking.booking_code}
                  variants={flipVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  style={reduce ? undefined : { transformOrigin: 'left center' }}
                  className="clay-card rounded-[28px] overflow-hidden"
                >
                  {/* Trust Cobalt Ticket Header */}
                  <div className="bg-brand-teal text-brand-teal-on px-5 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/15">
                    <div>
                      <span className="text-xs uppercase font-semibold text-brand-teal-muted tracking-wider block">
                        Mã phiếu đặt hẹn
                      </span>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-lg sm:text-xl font-mono tabular-nums font-bold text-white">
                          {booking.booking_code}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyCode(booking.booking_code)}
                          aria-label={`Sao chép mã ${booking.booking_code}`}
                          className="w-11 h-11 rounded-full bg-black/20 hover:bg-black/30 border border-white/25 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                          title="Sao chép mã"
                        >
                          <Copy size={15} aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <span
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border flex items-center gap-1.5 ${badge.className}`}
                    >
                      {badge.icon}
                      <span>{badge.label}</span>
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-5 sm:p-6 space-y-4">
                    {renderStatusTimeline(booking.status)}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div className="p-3.5 bg-surface-subtle/55 rounded-[18px]">
                        <span className="text-ink-muted block text-xs mb-0.5">Khách hàng &amp; SĐT</span>
                        <span className="font-bold text-ink-primary block text-sm">
                          {booking.customer_name}
                        </span>
                        <span className="font-mono tabular-nums text-ink-slate font-semibold block mt-0.5">
                          {booking.customer_phone}
                        </span>
                      </div>

                      <div className="p-3.5 bg-surface-subtle/55 rounded-[18px]">
                        <span className="text-ink-muted block text-xs mb-0.5">Thông tin Bé cưng</span>
                        <span className="font-bold text-ink-primary block text-sm">
                          {booking.pet_name || 'Bé cưng'}
                        </span>
                        <span className="text-ink-secondary block mt-0.5">
                          Cân nặng:{' '}
                          <strong className="font-mono tabular-nums text-ink-slate">
                            {booking.weight_kg} kg
                          </strong>
                        </span>
                      </div>

                      <div className="p-3.5 bg-surface-subtle/55 rounded-[18px]">
                        <span className="text-ink-muted block text-xs mb-0.5">Lịch hẹn</span>
                        <span className="font-mono tabular-nums font-bold text-ink-slate text-sm flex items-center gap-1.5">
                          <Calendar size={14} className="text-ink-muted" aria-hidden="true" />
                          <span>{booking.booking_date}</span>
                        </span>
                        <span className="font-mono tabular-nums font-bold text-ink-primary mt-0.5 flex items-center gap-1.5 text-xs">
                          <Clock size={13} className="text-accent-collar-ink" aria-hidden="true" />
                          <span>{booking.booking_time}</span>
                        </span>
                      </div>
                    </div>

                    {/* Services */}
                    <div className="p-3.5 bg-surface-subtle/55 rounded-[18px]">
                      <span className="text-xs font-semibold text-ink-secondary uppercase tracking-wider block mb-2">
                        Dịch vụ thực hiện
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {booking.service_names.map((sName, idx) => {
                          const matched = AVAILABLE_SERVICES.find(
                            (s) => s.id === booking.services[idx] || s.name === sName
                          );
                          const dotColor =
                            matched?.category === 'medical'
                              ? 'bg-corridor-medical'
                              : matched?.category === 'hotel'
                              ? 'bg-corridor-hotel'
                              : 'bg-corridor-spa';
                          return (
                            <span
                              key={idx}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-surface-pure text-ink-primary border border-rim"
                            >
                              <span className={`w-2 h-2 rounded-full ${dotColor}`} aria-hidden="true" />
                              <span>{sName}</span>
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    {/* Bottom Bar: QR & Total */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3.5 border-t-2 border-dashed border-strong">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-white border-2 border-clay rounded-[14px] flex-shrink-0">
                          <QRCode value={`PETCARE-CHECKIN:${booking.booking_code}`} size={60} level="M" />
                        </div>
                        <div>
                          <span className="font-display text-sm font-bold text-ink-primary block">
                            Mã check-in tự động
                          </span>
                          <span className="text-xs text-ink-secondary block">
                            Đưa mã này cho lễ tân khi tới phòng khám
                          </span>
                        </div>
                      </div>

                      <div className="text-center sm:text-right">
                        <span className="text-xs text-ink-secondary block">Chi phí tạm tính</span>
                        {booking.has_quote_only_service &&
                        ((booking.services.length === 1 && booking.services[0] === 'medical') ||
                          booking.estimated_price <= 0) ? (
                          <span className="font-bold text-state-success-ink text-sm">
                            Bác sĩ báo giá sau
                          </span>
                        ) : (
                          <>
                            <span className="font-mono tabular-nums text-lg font-bold text-accent-collar-ink">
                              {booking.estimated_price.toLocaleString('vi-VN')}đ
                            </span>
                            {booking.has_quote_only_service && (
                              <span className="text-xs text-state-success-ink font-medium block mt-0.5">
                                + Khám bệnh báo giá sau
                              </span>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
