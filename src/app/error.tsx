'use client';

import React, { useEffect } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('App Error Caught by Boundary:', error);
  }, [error]);

  return (
    <main className="min-h-screen w-full flex items-center justify-center p-4">
      <div className="max-w-md w-full clay-card rounded-[28px] p-6 sm:p-8 text-center">
        <div className="w-16 h-16 bg-state-error-soft text-state-error-ink rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-state-error-border shadow-[var(--shadow-clay-soft)]">
          <AlertTriangle size={28} aria-hidden="true" />
        </div>
        <h1 className="font-display text-xl font-bold text-ink-primary mb-2">
          Đã xảy ra sự cố tải trang
        </h1>
        <p className="text-sm text-ink-secondary mb-6 leading-relaxed">
          Hệ thống gặp trục trặc khi kết nối hoặc hiển thị dữ liệu. Vui lòng nhấn nút tải lại bên dưới.
        </p>
        <Button
          variant="secondary"
          onClick={() => reset()}
          className="w-full"
        >
          <RotateCcw size={16} aria-hidden="true" />
          <span>Tải lại trang</span>
        </Button>
      </div>
    </main>
  );
}
