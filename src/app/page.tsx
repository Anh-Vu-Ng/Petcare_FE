'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChatBox } from '../components/chat/ChatBox';
import { BookingContainer } from '../components/booking/BookingContainer';
import { BookingLookupTab } from '../components/booking/BookingLookupTab';
import { ThemeToggle } from '../components/ui/ThemeToggle';
import { PetcareBrandMark } from '../components/pet/PetIllustrations';
import { MessageSquare, CalendarCheck, Search } from 'lucide-react';

type TabKey = 'chat' | 'booking' | 'lookup';
const TAB_ORDER: TabKey[] = ['chat', 'booking', 'lookup'];

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabKey>('chat');
  const [exitingTab, setExitingTab] = useState<TabKey | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [hasSwitched, setHasSwitched] = useState<boolean>(false);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [mountedTabs, setMountedTabs] = useState<Record<TabKey, boolean>>({
    chat: true,
    booking: false,
    lookup: false,
  });
  const [prefillService, setPrefillService] = useState<string | undefined>(undefined);

  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const tabRefs = useRef<Record<TabKey, HTMLButtonElement | null>>({
    chat: null,
    booking: null,
    lookup: null,
  });

  const preloadTab = useCallback((tab: TabKey) => {
    setMountedTabs((prev) => (prev[tab] ? prev : { ...prev, [tab]: true }));
  }, []);

  const syncPillPosition = useCallback(
    (instant = false) => {
      const nav = navRef.current;
      const pill = pillRef.current;
      const activeEl = tabRefs.current[activeTab];
      if (!nav || !pill || !activeEl) return;

      const x = activeEl.offsetLeft;
      const width = activeEl.offsetWidth;
      if (width <= 0) return;

      if (instant || nav.dataset.pillReady !== 'true') {
        pill.style.transition = 'none';
        pill.style.width = `${width}px`;
        pill.style.transform = `translate3d(${x}px, 0, 0)`;
        pill.style.opacity = '1';
        void pill.offsetWidth;
        pill.style.transition = '';
        nav.dataset.pillReady = 'true';
        return;
      }

      pill.style.width = `${width}px`;
      pill.style.transform = `translate3d(${x}px, 0, 0)`;
      pill.style.opacity = '1';
    },
    [activeTab]
  );

  useIsomorphicLayoutEffect(() => {
    syncPillPosition(false);
  }, [syncPillPosition]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => syncPillPosition(true));
    observer.observe(nav);
    return () => observer.disconnect();
  }, [syncPillPosition]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) window.clearTimeout(transitionTimerRef.current);
    };
  }, []);

  const changeTab = (nextTab: TabKey) => {
    preloadTab(nextTab);
    if (nextTab === activeTab) return;

    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }

    const prevIdx = TAB_ORDER.indexOf(activeTab);
    const nextIdx = TAB_ORDER.indexOf(nextTab);
    const nextDir: 1 | -1 = nextIdx >= prevIdx ? 1 : -1;

    setExitingTab(activeTab);
    setDirection(nextDir);
    setHasSwitched(true);
    setIsTransitioning(true);
    setActiveTab(nextTab);

    transitionTimerRef.current = window.setTimeout(() => {
      setExitingTab(null);
      setIsTransitioning(false);
      transitionTimerRef.current = null;
    }, 390);

    if (typeof window !== 'undefined' && window.scrollY > 80) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const target = e.target as HTMLElement | null;
    if (!target) return;
    if (target.closest('input, textarea, select, [role="slider"]')) return;

    let el: HTMLElement | null = target;
    const stageEl = e.currentTarget;
    while (el && el !== stageEl) {
      if (el.scrollWidth > el.clientWidth + 2) {
        const overflowX = window.getComputedStyle(el).overflowX;
        if (overflowX === 'auto' || overflowX === 'scroll') return;
      }
      el = el.parentElement;
    }

    const curIdx = TAB_ORDER.indexOf(activeTab);
    if (curIdx > 0) preloadTab(TAB_ORDER[curIdx - 1]);
    if (curIdx < TAB_ORDER.length - 1) preloadTab(TAB_ORDER[curIdx + 1]);

    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY, time: e.timeStamp };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || e.changedTouches.length === 0) return;

    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    const dt = e.timeStamp - start.time;

    if (dt > 600 || Math.abs(dx) < 60 || Math.abs(dx) <= Math.abs(dy) * 1.4) {
      return;
    }

    const curIdx = TAB_ORDER.indexOf(activeTab);
    if (dx < 0 && curIdx < TAB_ORDER.length - 1) {
      changeTab(TAB_ORDER[curIdx + 1]);
    } else if (dx > 0 && curIdx > 0) {
      changeTab(TAB_ORDER[curIdx - 1]);
    }
  };

  const handleTouchCancel = () => {
    touchStartRef.current = null;
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
    let targetIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      targetIdx = (currentIdx + 1) % TAB_ORDER.length;
    } else if (e.key === 'ArrowLeft') {
      targetIdx = (currentIdx - 1 + TAB_ORDER.length) % TAB_ORDER.length;
    } else if (e.key === 'Home') {
      targetIdx = 0;
    } else if (e.key === 'End') {
      targetIdx = TAB_ORDER.length - 1;
    }

    if (targetIdx !== null) {
      e.preventDefault();
      const nextKey = TAB_ORDER[targetIdx];
      changeTab(nextKey);
      tabRefs.current[nextKey]?.focus();
    }
  };

  const handleOpenBooking = (serviceId?: string) => {
    setPrefillService(serviceId);
    changeTab('booking');
  };

  const getPanelClass = (tab: TabKey, activeBaseClass: string): string => {
    if (activeTab === tab) {
      const enterAnim =
        hasSwitched && isTransitioning
          ? direction === 1
            ? 'tab-enter-right'
            : 'tab-enter-left'
          : '';
      return enterAnim ? `${activeBaseClass} ${enterAnim}` : activeBaseClass;
    }
    if (exitingTab === tab) {
      const exitAnim = direction === 1 ? 'tab-exit-left' : 'tab-exit-right';
      return `w-full absolute inset-x-0 top-0 pointer-events-none select-none z-0 ${exitAnim}`;
    }
    return 'hidden';
  };

  const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: 'chat', label: 'Tư Vấn AI', icon: <MessageSquare size={16} aria-hidden="true" /> },
    { key: 'booking', label: 'Đặt Lịch Hẹn', icon: <CalendarCheck size={16} aria-hidden="true" /> },
    { key: 'lookup', label: 'Tra Cứu', icon: <Search size={16} aria-hidden="true" /> },
  ];

  return (
    <div className="min-h-screen w-full text-ink-primary flex flex-col">
      {/* Floating Claymorphic Navigation Dock */}
      <header className="sticky top-2 z-40 w-full px-3 sm:px-6 pt-1.5">
        <div className="max-w-7xl mx-auto rounded-[28px] clay-card bg-shell-bg/95 backdrop-blur-sm text-shell-ink px-3 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          {/* Brand Logo */}
          <div className="order-1 flex items-center gap-3">
            <PetcareBrandMark className="w-11 h-11 flex-shrink-0" />
            <div>
              <span className="font-display text-lg font-extrabold tracking-tight text-shell-ink-bright block leading-tight">
                Petcare
              </span>
              <span className="text-xs text-shell-muted font-medium block leading-snug">
                Phòng Khám &amp; Spa Thú Cưng
              </span>
            </div>
          </div>

          {/* Squishy Clay Segmented Navigation */}
          <nav
            ref={navRef}
            role="tablist"
            aria-label="Chức năng chính Petcare"
            className="group relative order-3 lg:order-2 flex items-center bg-shell-surface p-1 sm:p-1.5 rounded-full border-2 border-shell-border shadow-[var(--shadow-clay-inset)] w-full lg:w-auto justify-between lg:justify-start gap-0.5 sm:gap-1"
          >
            <span
              ref={pillRef}
              aria-hidden="true"
              style={{ opacity: 0 }}
              className="pointer-events-none absolute top-1 bottom-1 sm:top-1.5 sm:bottom-1.5 left-0 rounded-full bg-brand-teal shadow-[var(--shadow-clay-blue)] transition-[transform,width] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            />
            {tabs.map((tab, idx) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  ref={(el) => {
                    tabRefs.current[tab.key] = el;
                  }}
                  id={`tab-${tab.key}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.key}`}
                  tabIndex={isActive ? 0 : -1}
                  onPointerEnter={() => preloadTab(tab.key)}
                  onFocus={() => preloadTab(tab.key)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  onClick={() => changeTab(tab.key)}
                  className={`relative z-10 flex-1 lg:flex-initial min-w-0 flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-5 min-h-11 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-150 active:scale-[0.97] motion-reduce:transform-none cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-shell-surface ${
                    isActive
                      ? 'text-brand-teal-on bg-brand-teal shadow-[var(--shadow-clay-blue)] group-data-[pill-ready=true]:bg-transparent group-data-[pill-ready=true]:shadow-none'
                      : 'text-shell-tab-idle hover:text-ink-primary hover:bg-shell-hover'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <span
                      className={`inline-flex transition-transform duration-200 motion-reduce:transform-none ${
                        isActive ? 'scale-105' : ''
                      }`}
                    >
                      {tab.icon}
                    </span>
                    <span className="whitespace-nowrap">{tab.label}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Theme Mode Toggle */}
          <div className="order-2 lg:order-3 flex items-center">
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-3 sm:py-4 flex flex-col justify-start">
        <div
          className="relative w-full overflow-x-clip"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchCancel}
        >
          {mountedTabs.chat && (
            <div
              id="panel-chat"
              role="tabpanel"
              aria-labelledby="tab-chat"
              hidden={activeTab !== 'chat' && exitingTab !== 'chat'}
              aria-hidden={activeTab !== 'chat'}
              className={getPanelClass('chat', 'w-full flex flex-col relative z-10')}
            >
              <ChatBox onOpenBooking={handleOpenBooking} />
            </div>
          )}

          {mountedTabs.booking && (
            <div
              id="panel-booking"
              role="tabpanel"
              aria-labelledby="tab-booking"
              hidden={activeTab !== 'booking' && exitingTab !== 'booking'}
              aria-hidden={activeTab !== 'booking'}
              className={getPanelClass('booking', 'w-full pb-12 relative z-10')}
            >
              <BookingContainer
                prefillService={prefillService}
                onSwitchToChat={() => changeTab('chat')}
              />
            </div>
          )}

          {mountedTabs.lookup && (
            <div
              id="panel-lookup"
              role="tabpanel"
              aria-labelledby="tab-lookup"
              hidden={activeTab !== 'lookup' && exitingTab !== 'lookup'}
              aria-hidden={activeTab !== 'lookup'}
              className={getPanelClass('lookup', 'w-full pb-12 relative z-10')}
            >
              <BookingLookupTab />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
