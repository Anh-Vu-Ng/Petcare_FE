'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useForm, useWatch, FormProvider, FieldErrors } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import {
  bookingFormSchema,
  BookingFormData,
  BookingDetail,
  PetType,
} from '../../types/booking';
import { bookingApi } from '../../services/bookingApi';
import { CustomerPetInfoCard } from './CustomerPetInfoCard';
import { ServiceSelectorGrid } from './ServiceSelectorGrid';
import { DateTimeSlotPicker } from './DateTimeSlotPicker';
import { LivePriceSummaryCard } from './LivePriceSummaryCard';

const BookingConfirmationModal = dynamic(
  () => import('./BookingConfirmationModal').then((m) => m.BookingConfirmationModal),
  { ssr: false }
);

interface BookingContainerProps {
  onSwitchToChat?: () => void;
  prefillService?: string;
  initialPetType?: PetType;
  initialWeightKg?: number;
}

function getTodayISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

const ERROR_FIELD_TARGETS: Record<string, { href: string; label: string }> = {
  customer_name: { href: '#customer_name', label: 'Họ và tên khách hàng' },
  customer_phone: { href: '#customer_phone', label: 'Số điện thoại liên hệ' },
  pet_type: { href: '#pet_type_group', label: 'Loài thú cưng' },
  weight_kg: { href: '#weight_kg_input', label: 'Cân nặng của bé' },
  services: { href: '#booking_services', label: 'Dịch vụ chăm sóc' },
  booking_date: { href: '#booking_date_input', label: 'Ngày hẹn' },
  booking_time: { href: '#booking_slots', label: 'Khung giờ hẹn' },
};

export function BookingContainer({
  onSwitchToChat,
  prefillService,
  initialPetType = 'dog',
  initialWeightKg = 5,
}: BookingContainerProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdBooking, setCreatedBooking] = useState<BookingDetail | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showErrorSummary, setShowErrorSummary] = useState(false);
  const [errorFocusTick, setErrorFocusTick] = useState(0);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (errorFocusTick > 0) {
      errorSummaryRef.current?.focus();
    }
  }, [errorFocusTick]);

  const methods = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      customer_name: '',
      customer_phone: '',
      customer_email: '',
      pet_name: '',
      pet_type: initialPetType,
      weight_kg: initialWeightKg,
      services: prefillService ? [prefillService] : ['bath'],
      booking_date: getTodayISO(),
      booking_time: '',
      duration_days: 1,
      notes: '',
    },
    mode: 'onTouched',
  });

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = methods;

  useEffect(() => {
    if (prefillService) {
      setValue('services', [prefillService], { shouldValidate: true });
    }
  }, [prefillService, setValue]);

  useEffect(() => {
    setValue('pet_type', initialPetType, { shouldValidate: true });
  }, [initialPetType, setValue]);

  useEffect(() => {
    setValue('weight_kg', initialWeightKg, { shouldValidate: true });
  }, [initialWeightKg, setValue]);

  const [customerName, customerPhone, watchedServices, bookingDate, bookingTime] = useWatch({
    control,
    name: ['customer_name', 'customer_phone', 'services', 'booking_date', 'booking_time'],
  });

  const isStep1Done =
    (customerName || '').trim().length >= 2 &&
    /^(03|05|07|08|09)\d{8}$/.test(customerPhone || '');
  const isStep2Done = (watchedServices || []).length > 0;
  const isStep3Done = Boolean(bookingDate && bookingTime);

  const activeErrorEntries = Object.entries(errors).filter(
    ([, err]) => Boolean(err?.message)
  );

  const onInvalid = (invalidErrors: FieldErrors<BookingFormData>) => {
    if (Object.keys(invalidErrors).length > 0) {
      setShowErrorSummary(true);
      setErrorFocusTick((n) => n + 1);
    }
  };

  const onSubmit = async (data: BookingFormData) => {
    setShowErrorSummary(false);
    setIsSubmitting(true);
    try {
      const res = await bookingApi.createBooking(data);
      if (res.success && res.booking) {
        setCreatedBooking(res.booking);
        setIsModalOpen(true);
        toast.success('Đặt lịch hẹn chăm sóc thú cưng thành công!');
      } else {
        toast.error(res.message || 'Không thể tạo đơn đặt lịch, vui lòng thử lại.');
      }
    } catch (error: unknown) {
      console.error('Booking submission failed:', error);
      const message =
        error instanceof Error ? error.message : 'Có lỗi xảy ra trong quá trình đặt lịch.';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewBooking = () => {
    reset({
      customer_name: '',
      customer_phone: '',
      customer_email: '',
      pet_name: '',
      pet_type: initialPetType,
      weight_kg: initialWeightKg,
      services: ['bath'],
      booking_date: getTodayISO(),
      booking_time: '',
      duration_days: 1,
      notes: '',
    });
    setShowErrorSummary(false);
    setIsModalOpen(false);
    setCreatedBooking(null);
  };

  const progressSteps = [
    { label: '1. Hồ sơ bé', done: isStep1Done },
    { label: '2. Dịch vụ', done: isStep2Done },
    { label: '3. Giờ hẹn', done: isStep3Done },
  ];

  return (
    <div className="w-full">
      {/* Claymorphic Booking Header & Live Progress */}
      <div className="clay-card rounded-[28px] p-5 sm:p-6 mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-ink-primary tracking-[-0.02em]">
            Đặt Lịch Chăm Sóc &amp; Khám Bệnh
          </h1>
          <p className="text-xs sm:text-sm text-ink-secondary mt-1 leading-relaxed">
            Điền thông tin bé cưng và chọn khung giờ phù hợp. Chi phí được cập nhật tự động theo cân nặng.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          {progressSteps.map((step) => (
            <span
              key={step.label}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border-2 shadow-[var(--shadow-clay-soft)] transition-colors ${
                step.done
                  ? 'bg-state-success-soft text-state-success-ink border-state-success-border'
                  : 'bg-surface-subtle text-ink-primary border-rim'
              }`}
            >
              {step.done && <CheckCircle2 size={14} aria-hidden="true" />}
              <span>{step.label}</span>
            </span>
          ))}
        </div>
      </div>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate>
          {/* Focusable Error Summary */}
          {showErrorSummary && activeErrorEntries.length > 0 && (
            <div
              ref={errorSummaryRef}
              role="alert"
              tabIndex={-1}
              aria-labelledby="booking-error-summary-title"
              className="mb-6 p-4 rounded-[22px] bg-state-error-soft border-2 border-state-error-border text-state-error-ink shadow-[var(--shadow-clay-soft)] focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
            >
              <div className="flex items-center gap-2 font-display font-bold text-sm mb-2">
                <AlertCircle size={17} className="flex-shrink-0" aria-hidden="true" />
                <h2 id="booking-error-summary-title">
                  Vui lòng kiểm tra lại thông tin đặt lịch ({activeErrorEntries.length} mục)
                </h2>
              </div>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
                {activeErrorEntries.map(([field, err]) => {
                  const target = ERROR_FIELD_TARGETS[field];
                  return (
                    <li key={field}>
                      {target ? (
                        <a
                          href={target.href}
                          className="underline font-semibold hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded"
                        >
                          {target.label}: {String(err?.message)}
                        </a>
                      ) : (
                        <span>{String(err?.message)}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-start">
            {/* Form Steps Column */}
            <div className="flex flex-col gap-5 min-w-0">
              <CustomerPetInfoCard />
              <ServiceSelectorGrid />
              <DateTimeSlotPicker />
            </div>

            {/* Sticky Live Ledger Sidebar */}
            <div className="lg:sticky lg:top-[92px]">
              <LivePriceSummaryCard isSubmitting={isSubmitting} />
            </div>
          </div>
        </form>
      </FormProvider>

      <BookingConfirmationModal
        booking={createdBooking}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onNewBooking={handleNewBooking}
        onSwitchToChat={() => {
          setIsModalOpen(false);
          if (onSwitchToChat) onSwitchToChat();
        }}
      />
    </div>
  );
}
