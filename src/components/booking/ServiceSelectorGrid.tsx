'use client';

import React from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { BookingFormData, AVAILABLE_SERVICES, ServiceDefinition } from '../../types/booking';
import {
  Bath,
  Scissors,
  Sparkles,
  Ear,
  ShieldCheck,
  Stethoscope,
  Hotel,
  Check,
  Plus,
  Minus,
  Gift,
  Percent,
  AlertCircle,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { EASE_OUT, FAST_EXIT } from '../../utils/motion';

function getServiceIcon(iconName: string, size = 16) {
  switch (iconName) {
    case 'Bath':
      return <Bath size={size} aria-hidden="true" />;
    case 'Scissors':
      return <Scissors size={size} aria-hidden="true" />;
    case 'Sparkles':
      return <Sparkles size={size} aria-hidden="true" />;
    case 'Ear':
      return <Ear size={size} aria-hidden="true" />;
    case 'Flame':
      return <ShieldCheck size={size} aria-hidden="true" />;
    case 'Stethoscope':
      return <Stethoscope size={size} aria-hidden="true" />;
    case 'Hotel':
      return <Hotel size={size} aria-hidden="true" />;
    default:
      return <Sparkles size={size} aria-hidden="true" />;
  }
}

function getCategoryStyle(category: ServiceDefinition['category']) {
  switch (category) {
    case 'medical':
      return {
        dot: 'bg-corridor-medical',
        label: 'Khám bệnh',
        badge: 'bg-state-success-soft text-state-success-ink border-state-success-border',
        selectedCard: 'bg-state-success-soft/75 border-state-success',
        selectedCheck: 'bg-state-success border-state-success text-white',
      };
    case 'hotel':
      return {
        dot: 'bg-corridor-hotel',
        label: 'Lưu trú',
        badge: 'bg-slate-soft text-slate-soft-ink border-slate-soft-border',
        selectedCard: 'bg-brand-teal-soft/80 border-brand-teal',
        selectedCheck: 'bg-brand-teal border-brand-teal text-white',
      };
    default:
      return {
        dot: 'bg-corridor-spa',
        label: 'Spa',
        badge: 'bg-accent-collar-soft text-accent-collar-soft-ink border-accent-collar-soft-border',
        selectedCard: 'bg-accent-collar-soft/80 border-accent-collar',
        selectedCheck: 'bg-accent-collar border-accent-collar text-white',
      };
  }
}

export function ServiceSelectorGrid() {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext<BookingFormData>();
  const reduce = useReducedMotion();

  const [rawServices, rawWeightKg, rawDurationDays] = useWatch({
    control,
    name: ['services', 'weight_kg', 'duration_days'],
  });
  const selectedServices = rawServices || [];
  const weightKg = rawWeightKg || 5;
  const durationDays = rawDurationDays || 1;

  let weightFactor = 1.0;
  if (weightKg >= 20) weightFactor = 1.8;
  else if (weightKg >= 10) weightFactor = 1.5;
  else if (weightKg >= 5) weightFactor = 1.2;

  const toggleService = (serviceId: string) => {
    if (selectedServices.includes(serviceId)) {
      setValue(
        'services',
        selectedServices.filter((id) => id !== serviceId),
        { shouldValidate: true }
      );
    } else {
      setValue('services', [...selectedServices, serviceId], { shouldValidate: true });
    }
  };

  const handleDurationChange = (delta: number) => {
    const next = Math.max(1, Math.min(30, durationDays + delta));
    setValue('duration_days', next, { shouldValidate: true });
  };

  const isBoardingSelected = selectedServices.includes('boarding');

  let boardingDiscount = 0;
  let hasFreeBathGift = false;
  if (durationDays >= 11) {
    boardingDiscount = 15;
    hasFreeBathGift = true;
  } else if (durationDays >= 6) {
    boardingDiscount = 10;
  } else if (durationDays >= 4) {
    boardingDiscount = 5;
  }

  return (
    <section
      id="booking_services"
      tabIndex={-1}
      className="clay-card rounded-[28px] p-5 sm:p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b-2 border-divider">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-full bg-brand-teal text-brand-teal-on shadow-[var(--shadow-clay-blue)] flex items-center justify-center font-mono tabular-nums font-bold text-xs flex-shrink-0">
            02
          </div>
          <div>
            <h2 className="font-display font-extrabold text-ink-primary text-base sm:text-lg leading-tight">
              Lựa chọn Dịch vụ Chăm sóc &amp; Khám
              <span className="ml-2 text-xs font-mono tabular-nums font-semibold text-ink-secondary">
                ({selectedServices.length} đã chọn)
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-ink-secondary mt-0.5">
              Có thể kết hợp nhiều dịch vụ trong cùng một lịch hẹn
            </p>
          </div>
        </div>

        {/* Semantic Corridor Legend */}
        <div className="flex items-center gap-3 text-xs font-semibold text-ink-secondary">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-corridor-spa" aria-hidden="true" /> Spa
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-corridor-medical" aria-hidden="true" /> Khám bệnh
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-corridor-hotel" aria-hidden="true" /> Lưu trú
          </span>
        </div>
      </div>

      {errors.services && (
        <div
          id="booking_services_error"
          role="alert"
          className="mb-4 p-3.5 bg-state-error-soft border-2 border-state-error-border rounded-[16px] text-xs sm:text-sm text-state-error-ink font-medium flex items-center gap-2"
        >
          <AlertCircle size={16} className="flex-shrink-0" aria-hidden="true" />
          <span>{errors.services.message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-4">
        {AVAILABLE_SERVICES.map((service) => {
          const isSelected = selectedServices.includes(service.id);
          const catStyle = getCategoryStyle(service.category);

          let displayPrice = service.basePrice;
          if (service.weightTierFactor) {
            displayPrice = Math.round((service.basePrice * weightFactor) / 1000) * 1000;
          }

          return (
            <motion.button
              key={service.id}
              type="button"
              whileTap={reduce ? undefined : { scale: 0.985 }}
              onClick={() => toggleService(service.id)}
              aria-pressed={isSelected}
              className={`text-left p-4 rounded-[22px] clay-tile border-2 transition-all duration-200 hover:-translate-y-0.5 motion-reduce:transform-none cursor-pointer select-none flex flex-col justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card ${
                isSelected
                  ? catStyle.selectedCard
                  : 'bg-surface-subtle/55 border-transparent hover:bg-surface-subtle'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center border-2 flex-shrink-0 transition-colors ${
                        isSelected
                          ? catStyle.selectedCheck
                          : 'border-clay bg-surface-pure group-hover:border-strong'
                      }`}
                    >
                      <AnimatePresence>
                        {isSelected && (
                          <motion.span
                            key="check"
                            initial={reduce ? { opacity: 0 } : { scale: 0, rotate: -45 }}
                            animate={reduce ? { opacity: 1 } : { scale: 1, rotate: 0 }}
                            exit={reduce ? { opacity: 0, transition: FAST_EXIT } : { scale: 0, transition: FAST_EXIT }}
                            transition={{ duration: reduce ? 0.14 : 0.22, ease: EASE_OUT }}
                            className="inline-flex items-center justify-center"
                          >
                            <Check size={12} strokeWidth={3} aria-hidden="true" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>

                    <span className="p-2 rounded-full bg-surface-pure shadow-[var(--shadow-clay-soft)] text-ink-primary flex-shrink-0">
                      {getServiceIcon(service.iconName, 15)}
                    </span>

                    <span className="font-display text-sm sm:text-base font-bold leading-snug text-ink-primary">
                      {service.name}
                    </span>
                  </div>

                  <span
                    className={`w-2.5 h-2.5 rounded-full flex-shrink-0 mt-1.5 ${catStyle.dot}`}
                    title={catStyle.label}
                  />
                </div>

                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed line-clamp-2 pl-8 mb-3">
                  {service.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-divider text-xs pl-8">
                {service.isQuoteOnly ? (
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${catStyle.badge}`}
                  >
                    <Stethoscope size={13} aria-hidden="true" />
                    <span>{service.badge}</span>
                  </span>
                ) : service.isDurationBased ? (
                  <div className="flex items-center justify-between w-full gap-2 flex-wrap">
                    <span className="font-mono tabular-nums font-bold text-ink-slate text-sm">
                      {displayPrice.toLocaleString('vi-VN')}đ
                      <span className="text-xs font-sans font-normal text-ink-muted">/ngày</span>
                    </span>
                    {service.badge && (
                      <span className="text-xs font-semibold text-state-warning-ink bg-state-warning-soft px-2.5 py-0.5 rounded-full border border-state-warning-border">
                        {service.badge}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center justify-between w-full gap-2">
                    <span className="font-mono tabular-nums font-bold text-ink-slate text-sm">
                      {displayPrice.toLocaleString('vi-VN')}đ
                    </span>
                    {service.weightTierFactor && (
                      <span className="text-xs font-mono tabular-nums text-ink-muted">
                        mức {weightKg} kg
                      </span>
                    )}
                  </div>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Boarding Duration Controls */}
      <div className="collapse-grid" data-open={isBoardingSelected}>
        <div className="collapse-inner">
          <div className="bg-state-warning-soft rounded-[22px] p-4 sm:p-5 border-2 border-state-warning-border mt-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-brand-teal text-brand-teal-on rounded-full shadow-[var(--shadow-clay-blue)] flex-shrink-0">
                  <Hotel size={16} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-sm sm:text-base font-bold text-ink-primary">
                    Thời gian lưu trú (Khách sạn 24h)
                  </h3>
                  <p className="text-xs text-ink-secondary">
                    Gửi bé dài ngày nhận ưu đãi đến 15% và quà tặng Tắm Spa
                  </p>
                </div>
              </div>

              <div className="flex items-center self-start sm:self-auto gap-2 bg-surface-pure px-3 py-1.5 rounded-full border-2 border-state-warning-border shadow-[var(--shadow-clay-soft)]">
                <span className="text-xs text-ink-secondary font-medium mr-1">Số ngày:</span>
                <button
                  type="button"
                  onClick={() => handleDurationChange(-1)}
                  disabled={durationDays <= 1}
                  aria-label="Giảm số ngày lưu trú"
                  className="w-11 h-11 rounded-full bg-surface-subtle hover:bg-surface-hover text-ink-primary shadow-[var(--shadow-clay-soft)] flex items-center justify-center disabled:opacity-35 disabled:pointer-events-none transition-all cursor-pointer active:scale-95 motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
                >
                  <Minus size={15} aria-hidden="true" />
                </button>
                <span className="w-8 text-center text-sm font-mono tabular-nums font-bold text-ink-slate">
                  {durationDays}
                </span>
                <button
                  type="button"
                  onClick={() => handleDurationChange(1)}
                  disabled={durationDays >= 30}
                  aria-label="Tăng số ngày lưu trú"
                  className="w-11 h-11 rounded-full bg-accent-collar hover:bg-accent-collar-hover text-white shadow-[var(--shadow-clay-pill)] flex items-center justify-center disabled:opacity-35 disabled:pointer-events-none transition-all cursor-pointer active:scale-95 motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
                >
                  <Plus size={15} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="bg-surface-pure rounded-[16px] p-3.5 border border-state-warning-border">
              <div className="flex items-center justify-between text-xs font-semibold mb-2">
                <span className="text-ink-secondary flex items-center gap-1.5">
                  <Percent size={13} className="text-accent-collar-ink" aria-hidden="true" />
                  <span>Mốc ưu đãi lưu trú</span>
                </span>
                <span className="text-state-warning-ink font-bold">
                  {boardingDiscount > 0
                    ? `Đang áp dụng giảm ${boardingDiscount}%`
                    : 'Từ 4 ngày để giảm 5%'}
                </span>
              </div>

              <div className="w-full h-2 bg-surface-subtle rounded-full overflow-hidden mb-3">
                <div
                  className="h-full w-full origin-left bg-accent-collar rounded-full transition-transform duration-300 motion-reduce:transition-none"
                  style={{ transform: `scaleX(${Math.min(1, durationDays / 12)})` }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-center font-mono tabular-nums">
                <div
                  className={`p-2 rounded-full border ${
                    durationDays >= 4
                      ? 'bg-state-warning-soft text-state-warning-ink border-state-warning-border font-bold'
                      : 'bg-surface-subtle/40 text-ink-muted border-divider'
                  }`}
                >
                  4–5 ngày: -5%
                </div>
                <div
                  className={`p-2 rounded-full border ${
                    durationDays >= 6
                      ? 'bg-state-warning-soft text-state-warning-ink border-state-warning-border font-bold'
                      : 'bg-surface-subtle/40 text-ink-muted border-divider'
                  }`}
                >
                  6–10 ngày: -10%
                </div>
                <div
                  className={`p-2 rounded-full border ${
                    durationDays >= 11
                      ? 'bg-accent-collar-soft text-accent-collar-soft-ink border-accent-collar-soft-border font-bold'
                      : 'bg-surface-subtle/40 text-ink-muted border-divider'
                  }`}
                >
                  &ge;11 ngày: -15% + Spa
                </div>
              </div>

              {hasFreeBathGift && (
                <div className="mt-3 text-xs text-state-success-ink bg-state-success-soft border border-state-success-border rounded-[12px] px-3.5 py-2.5 flex items-center gap-2 font-semibold">
                  <Gift size={15} className="text-state-success-ink flex-shrink-0" aria-hidden="true" />
                  <span>Bé được tặng kèm 1 suất Tắm Spa &amp; Chăm sóc lông miễn phí</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
