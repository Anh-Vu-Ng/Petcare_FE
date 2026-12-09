'use client';

import React, { useState } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { BookingFormData, PetType } from '../../types/booking';
import { PetSpeciesAvatar } from '../pet/PetIllustrations';
import { User, Phone, CheckCircle2 } from 'lucide-react';

const WEIGHT_PRESETS = [
  { label: '3 kg', value: 3, desc: 'Poodle, Phốc sóc' },
  { label: '5 kg', value: 5, desc: 'Mèo ta, Corgi nhỏ' },
  { label: '10 kg', value: 10, desc: 'Shiba, Pug' },
  { label: '15 kg', value: 15, desc: 'Corgi, Bull Pháp' },
  { label: '20+ kg', value: 25, desc: 'Golden, Husky' },
];

export function CustomerPetInfoCard() {
  const {
    register,
    control,
    setValue,
    formState: { errors },
  } = useFormContext<BookingFormData>();

  const [petType, rawWeightKg, rawCustomerPhone] = useWatch({
    control,
    name: ['pet_type', 'weight_kg', 'customer_phone'],
  });
  const weightKg = rawWeightKg || 5;
  const customerPhone = rawCustomerPhone || '';

  const [draftWeight, setDraftWeight] = useState<string | null>(null);
  const displayedWeight = draftWeight ?? String(weightKg);

  const isPhoneValid = /^(03|05|07|08|09)\d{8}$/.test(customerPhone);

  const handlePetTypeSelect = (type: PetType) => {
    setValue('pet_type', type, { shouldValidate: true });
  };

  const handleWeightChange = (newWeight: number) => {
    const clamped = Math.max(0.5, Math.min(60, Number(newWeight)));
    setValue('weight_kg', clamped, { shouldValidate: true });
    setDraftWeight(null);
  };

  const handleWeightTextChange = (raw: string) => {
    setDraftWeight(raw);
    const parsed = parseFloat(raw);
    if (!isNaN(parsed) && parsed >= 0.5 && parsed <= 60) {
      setValue('weight_kg', parsed, { shouldValidate: true });
    }
  };

  const handleWeightBlur = () => {
    const parsed = parseFloat(displayedWeight);
    if (isNaN(parsed) || parsed < 0.5) {
      handleWeightChange(0.5);
    } else {
      handleWeightChange(parsed);
    }
  };

  const petChoices: { type: PetType; label: string; idleBg: string }[] = [
    { type: 'dog', label: 'Cún Cưng', idleBg: 'bg-accent-collar-soft/70 hover:bg-accent-collar-soft' },
    { type: 'cat', label: 'Mèo Cưng', idleBg: 'bg-lilac-soft/80 hover:bg-lilac-soft' },
    { type: 'other', label: 'Thú Nhỏ', idleBg: 'bg-state-success-soft/80 hover:bg-state-success-soft' },
  ];

  return (
    <section className="clay-card rounded-[28px] p-5 sm:p-6">
      <div className="flex items-center gap-3.5 mb-5 pb-4 border-b-2 border-divider">
        <div className="w-10 h-10 rounded-full bg-brand-teal text-brand-teal-on shadow-[var(--shadow-clay-blue)] flex items-center justify-center font-mono tabular-nums font-bold text-xs flex-shrink-0">
          01
        </div>
        <div>
          <h2 className="font-display font-extrabold text-ink-primary text-base sm:text-lg leading-tight">
            Thông tin Khách hàng &amp; Thú cưng
          </h2>
          <p className="text-xs sm:text-sm text-ink-secondary mt-0.5">
            Số điện thoại chính xác dùng để xác nhận lịch hẹn và tra cứu mã check-in
          </p>
        </div>
      </div>

      <div className="space-y-5">
        {/* Customer Name & Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="customer_name"
              className="block text-sm font-semibold text-ink-primary mb-1.5"
            >
              Họ và tên khách hàng <span className="text-state-error-ink">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-ink-muted">
                <User size={16} aria-hidden="true" />
              </div>
              <input
                id="customer_name"
                type="text"
                placeholder="VD: Nguyễn Văn An"
                aria-required="true"
                aria-invalid={Boolean(errors.customer_name)}
                aria-describedby={errors.customer_name ? 'customer_name_error' : undefined}
                {...register('customer_name')}
                className={`w-full pl-10 pr-3.5 py-2.5 bg-surface-pure border-2 rounded-[16px] shadow-[var(--shadow-clay-inset)] text-sm text-ink-primary placeholder-ink-muted focus:outline-none focus:ring-2 transition-colors ${
                  errors.customer_name
                    ? 'border-state-error-ink focus:ring-state-error-ink/20'
                    : 'border-clay focus:border-control-active-border focus:ring-focus-ring/20'
                }`}
              />
            </div>
            {errors.customer_name && (
              <p id="customer_name_error" role="alert" className="text-xs text-state-error-ink mt-1.5 font-medium">
                {errors.customer_name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="customer_phone"
              className="text-sm font-semibold text-ink-primary mb-1.5 flex items-center justify-between"
            >
              <span>
                Số điện thoại liên hệ <span className="text-state-error-ink">*</span>
              </span>
              {isPhoneValid && (
                <span className="text-xs text-state-success-ink font-semibold flex items-center gap-1">
                  <CheckCircle2 size={13} aria-hidden="true" /> Hợp lệ
                </span>
              )}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-ink-muted">
                <Phone size={16} aria-hidden="true" />
              </div>
              <input
                id="customer_phone"
                type="tel"
                maxLength={10}
                placeholder="VD: 0987654321"
                aria-required="true"
                aria-invalid={Boolean(errors.customer_phone)}
                aria-describedby={errors.customer_phone ? 'customer_phone_error' : undefined}
                {...register('customer_phone')}
                className={`w-full pl-10 pr-3.5 py-2.5 bg-surface-pure border-2 rounded-[16px] shadow-[var(--shadow-clay-inset)] text-sm font-mono tabular-nums text-ink-primary placeholder-ink-muted focus:outline-none focus:ring-2 transition-colors ${
                  errors.customer_phone
                    ? 'border-state-error-ink focus:ring-state-error-ink/20'
                    : isPhoneValid
                    ? 'border-state-success-ink focus:border-state-success-ink focus:ring-state-success-ink/20'
                    : 'border-clay focus:border-control-active-border focus:ring-focus-ring/20'
                }`}
              />
            </div>
            {errors.customer_phone && (
              <p id="customer_phone_error" role="alert" className="text-xs text-state-error-ink mt-1.5 font-medium">
                {errors.customer_phone.message}
              </p>
            )}
          </div>
        </div>

        {/* Pet Name & Pastel Clay Species Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
          <div className="sm:col-span-5">
            <label
              htmlFor="pet_name"
              className="block text-sm font-semibold text-ink-primary mb-1.5"
            >
              Tên bé cưng <span className="text-ink-muted font-normal">(không bắt buộc)</span>
            </label>
            <input
              id="pet_name"
              type="text"
              placeholder="VD: Mimi, Bơ, Lu, Cà Phê..."
              {...register('pet_name')}
              className="w-full px-3.5 py-2.5 bg-surface-pure border-2 border-clay rounded-[16px] shadow-[var(--shadow-clay-inset)] text-sm text-ink-primary placeholder-ink-muted focus:outline-none focus:border-control-active-border focus:ring-2 focus:ring-focus-ring/20 transition-colors"
            />
          </div>

          <fieldset
            id="pet_type_group"
            tabIndex={-1}
            className="sm:col-span-7 focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-[18px]"
          >
            <legend className="block text-sm font-semibold text-ink-primary mb-1.5">
              Loài thú cưng <span className="text-state-error-ink">*</span>
            </legend>
            <div className="grid grid-cols-3 gap-2.5">
              {petChoices.map((item) => {
                const isSelected = petType === item.type;
                return (
                  <button
                    key={item.type}
                    type="button"
                    onClick={() => handlePetTypeSelect(item.type)}
                    aria-pressed={isSelected}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 min-h-[68px] sm:min-h-12 py-2 px-2.5 rounded-[22px] sm:rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer select-none active:scale-[0.97] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card ${
                      isSelected
                        ? 'bg-brand-teal text-brand-teal-on shadow-[var(--shadow-clay-blue)] border-2 border-white/25'
                        : `${item.idleBg} text-ink-primary clay-tile border-2 border-transparent`
                    }`}
                  >
                    <PetSpeciesAvatar type={item.type} active={isSelected} className="w-8 h-8 flex-shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
            {errors.pet_type && (
              <p role="alert" className="text-xs text-state-error-ink mt-1.5 font-medium">
                {errors.pet_type.message}
              </p>
            )}
          </fieldset>
        </div>

        {/* Flat Pastel Weight Tray & Squishy Pill Presets */}
        <div className="bg-surface-subtle/75 rounded-[20px] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <div>
              <label htmlFor="weight_kg_input" className="text-sm font-semibold text-ink-primary">
                Cân nặng của bé
              </label>
              <span className="text-xs text-ink-secondary ml-1.5">
                (Xác định mức giá Spa &amp; Khách sạn)
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-surface-pure border-2 border-clay px-3.5 py-1.5 rounded-full shadow-[var(--shadow-clay-soft)] focus-within:border-control-active-border focus-within:ring-2 focus-within:ring-focus-ring/25 transition-colors">
              <input
                id="weight_kg_input"
                type="number"
                step="0.5"
                min="0.5"
                max="60"
                aria-invalid={Boolean(errors.weight_kg)}
                aria-describedby={errors.weight_kg ? 'weight_kg_error' : undefined}
                value={displayedWeight}
                onChange={(e) => handleWeightTextChange(e.target.value)}
                onBlur={handleWeightBlur}
                className="w-14 text-center text-sm font-mono tabular-nums font-bold text-ink-slate bg-transparent focus:outline-none"
              />
              <span className="text-xs font-mono font-bold text-ink-secondary">kg</span>
            </div>
          </div>

          {errors.weight_kg && (
            <p id="weight_kg_error" role="alert" className="text-xs text-state-error-ink mb-2.5 font-medium">
              {errors.weight_kg.message}
            </p>
          )}

          <div className="mb-4 px-0.5 py-2.5">
            <input
              type="range"
              aria-label="Thanh chọn cân nặng thú cưng"
              min="0.5"
              max="40"
              step="0.5"
              value={Math.min(40, weightKg)}
              onChange={(e) => handleWeightChange(parseFloat(e.target.value))}
              className="petcare-range"
            />
            <div className="flex justify-between text-xs font-mono tabular-nums font-medium text-ink-secondary mt-2">
              <span>0.5kg</span>
              <span>10kg</span>
              <span>20kg</span>
              <span>30kg</span>
              <span>40kg+</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-ink-secondary font-medium mr-1">Chọn nhanh:</span>
            {WEIGHT_PRESETS.map((preset) => {
              const isCurrent = Math.abs(weightKg - preset.value) < 0.5;
              return (
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => handleWeightChange(preset.value)}
                  aria-pressed={isCurrent}
                  title={preset.desc}
                  className={`min-h-11 px-4 py-1.5 rounded-full text-xs font-mono tabular-nums font-bold transition-all duration-200 cursor-pointer border-2 active:scale-[0.97] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-subtle ${
                    isCurrent
                      ? 'bg-accent-collar text-white border-white/25 shadow-[var(--shadow-clay-pill)]'
                      : 'bg-surface-pure text-ink-primary border-clay shadow-[var(--shadow-clay-soft)] hover:border-control-active-border'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
