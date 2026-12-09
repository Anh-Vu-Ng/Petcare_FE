import React from 'react';
import { PetType } from '../../types/booking';

export function PetcareBrandMark({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
    >
      {/* Chunky Clay Squircle Base */}
      <rect x="2" y="3" width="44" height="43" rx="16" fill="var(--brand-mark-bg, #0F766E)" />
      {/* Glossy Clay Top Sheen */}
      <path
        d="M11,9.5 C16,6.5 31,6.5 36,9.5"
        fill="none"
        stroke="rgba(255,255,255,0.42)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Accent Collar Charm */}
      <circle cx="37" cy="11" r="5" fill="var(--brand-mark-dot, #C84B1D)" stroke="#FFFFFF" strokeWidth="1.5" />
      {/* Soft Paw Emblem */}
      <ellipse cx="24" cy="29.5" rx="6.8" ry="5.5" fill="#FFFFFF" />
      <circle cx="15.2" cy="21.5" r="2.7" fill="#FFFFFF" />
      <circle cx="20.6" cy="17.4" r="2.7" fill="#FFFFFF" />
      <circle cx="27.4" cy="17.4" r="2.7" fill="#FFFFFF" />
      <circle cx="32.8" cy="21.5" r="2.7" fill="#FFFFFF" />
    </svg>
  );
}

export function DogCatWelcomeHero({ className = 'w-48 h-32' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 136"
      className={className}
      aria-hidden="true"
    >
      {/* Pastel Clay Stage Cushion */}
      <ellipse cx="120" cy="118" rx="96" ry="12" fill="var(--pet-stage-cushion, #E4ECFA)" />
      <path
        d="M36,104 C32,54 68,18 120,18 C172,18 208,54 204,104 Z"
        fill="var(--pet-stage-dome, #EBF4FF)"
      />

      {/* Playful Floating Spa Bubbles */}
      <circle cx="34" cy="54" r="6" fill="var(--pet-bubble-1, #F3EEFF)" stroke="var(--pet-bubble-1-stroke, #D4C2FA)" strokeWidth="1.5" />
      <circle cx="206" cy="48" r="7" fill="var(--pet-bubble-2, #FFF1E6)" stroke="var(--pet-bubble-2-stroke, #FBCBA8)" strokeWidth="1.5" />
      <circle cx="196" cy="28" r="3.5" fill="var(--pet-bubble-3, #BBD7FF)" />

      {/* Warm Heart Sparkle Between Dog & Cat */}
      <path
        d="M120,34 C117.5,28.5 109.5,28.5 109.5,35 C109.5,40.5 120,46.5 120,46.5 C120,46.5 130.5,40.5 130.5,35 C130.5,28.5 122.5,28.5 120,34 Z"
        fill="var(--accent-collar)"
      />

      {/* Left Companion: Joyful Shiba Pup */}
      <g className="pet-float-soft">
        <path
          d="M54,100 Q34,88 41,70 Q50,64 59,78"
          fill="var(--pet-fur-dog)"
          stroke="var(--pet-outline, #251F3A)"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <ellipse
          cx="78"
          cy="98"
          rx="22"
          ry="17"
          fill="var(--pet-fur-dog)"
          stroke="var(--pet-outline, #251F3A)"
          strokeWidth="2.3"
        />
        <ellipse cx="79" cy="100" rx="12" ry="11.5" fill="var(--pet-fur-cream)" />
        {/* Ears */}
        <polygon
          points="56,59 61,32 74,50"
          fill="var(--pet-fur-dog-deep)"
          stroke="var(--pet-outline, #251F3A)"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <polygon points="60,55 63,39 70,49" fill="var(--pet-blush)" opacity="0.7" />
        <polygon
          points="102,59 97,32 84,50"
          fill="var(--pet-fur-dog-deep)"
          stroke="var(--pet-outline, #251F3A)"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <polygon points="98,55 95,39 88,49" fill="var(--pet-blush)" opacity="0.7" />
        {/* Head */}
        <ellipse
          cx="79"
          cy="66"
          rx="25"
          ry="21.5"
          fill="var(--pet-fur-dog)"
          stroke="var(--pet-outline, #251F3A)"
          strokeWidth="2.3"
        />
        {/* Glossy Clay Forehead Highlight */}
        <path
          d="M66,50 Q79,45.5 92,50"
          fill="none"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Cream Cheek Mask */}
        <path
          d="M57,70 Q66,59 79,61 Q92,59 101,70 Q94,85 79,85 Q64,85 57,70 Z"
          fill="var(--pet-fur-cream)"
        />
        {/* Eyes & Rosy Cheeks */}
        <circle cx="69.5" cy="64" r="2.9" fill="var(--pet-ink, #1E1B2E)" />
        <circle cx="68.5" cy="63" r="1" fill="#FFFFFF" />
        <circle cx="88.5" cy="64" r="2.9" fill="var(--pet-ink, #1E1B2E)" />
        <circle cx="87.5" cy="63" r="1" fill="#FFFFFF" />
        <ellipse cx="63.5" cy="71" rx="3.6" ry="2" fill="var(--pet-blush)" opacity="0.75" />
        <ellipse cx="94.5" cy="71" rx="3.6" ry="2" fill="var(--pet-blush)" opacity="0.75" />
        {/* Nose & Happy Tongue */}
        <ellipse cx="79" cy="70.5" rx="3.4" ry="2.3" fill="var(--pet-ink, #1E1B2E)" />
        <path
          d="M74,75 Q79,79.5 84,75"
          fill="none"
          stroke="var(--pet-ink, #1E1B2E)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M76.5,77.5 Q79,82.5 81.5,77.5 Z" fill="var(--pet-blush)" />
        {/* Orange Clay Collar + Blue Tag */}
        <path
          d="M62,86 Q79,92.5 96,86"
          fill="none"
          stroke="var(--pet-collar)"
          strokeWidth="4.4"
          strokeLinecap="round"
        />
        <circle cx="79" cy="92" r="3.8" fill="var(--pet-tag)" stroke="#FFFFFF" strokeWidth="1.4" />
      </g>

      {/* Right Companion: Calico Kitty */}
      <g>
        <path
          d="M179,103 Q198,100 194,80 Q190,71 183,78"
          fill="none"
          stroke="var(--pet-outline, #251F3A)"
          strokeWidth="5.4"
          strokeLinecap="round"
        />
        <path
          d="M179,103 Q198,100 194,80 Q190,71 183,78"
          fill="none"
          stroke="var(--pet-fur-cat)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <ellipse
          cx="160"
          cy="100"
          rx="19.5"
          ry="15.5"
          fill="var(--pet-fur-cat)"
          stroke="var(--pet-outline, #251F3A)"
          strokeWidth="2.3"
        />
        <ellipse cx="160" cy="102" rx="10.5" ry="9.5" fill="#FFFFFF" opacity="0.82" />
        {/* Ears */}
        <polygon
          points="139,62 141,38 156,52"
          fill="var(--pet-fur-cat-patch)"
          stroke="var(--pet-outline, #251F3A)"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <polygon points="142,58 144,44 152,52" fill="var(--pet-blush)" opacity="0.72" />
        <polygon
          points="181,62 179,38 164,52"
          fill="var(--pet-fur-cat)"
          stroke="var(--pet-outline, #251F3A)"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <polygon points="178,58 176,44 168,52" fill="var(--pet-blush)" opacity="0.72" />
        {/* Head */}
        <ellipse
          cx="160"
          cy="69"
          rx="22"
          ry="19"
          fill="var(--pet-fur-cat)"
          stroke="var(--pet-outline, #251F3A)"
          strokeWidth="2.3"
        />
        {/* Calico Patch */}
        <path
          d="M140,60 Q149,51 157,57 Q150,67 139,66 Z"
          fill="var(--pet-fur-cat-patch)"
        />
        {/* Smiling Eyes */}
        <path
          d="M147,68 Q151,63.5 155,68"
          fill="none"
          stroke="var(--pet-ink, #1E1B2E)"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M165,68 Q169,63.5 173,68"
          fill="none"
          stroke="var(--pet-ink, #1E1B2E)"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        {/* Whiskers */}
        <path
          d="M137,70.5 L144.5,71.5 M137,74.5 L144.5,74.5 M183,70.5 L175.5,71.5 M183,74.5 L175.5,74.5"
          stroke="var(--pet-ink, #1E1B2E)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Nose & Smile */}
        <polygon points="158,71 162,71 160,74.5" fill="var(--pet-blush)" />
        <path
          d="M155.5,76.5 Q160,80 164.5,76.5"
          fill="none"
          stroke="var(--pet-ink, #1E1B2E)"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        {/* Cobalt Blue Collar & Bell */}
        <path
          d="M145,87 Q160,92.5 175,87"
          fill="none"
          stroke="var(--brand-teal)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="160" cy="92" r="3.4" fill="var(--pet-fur-dog)" stroke="var(--pet-ink, #1E1B2E)" strokeWidth="1.3" />
      </g>
    </svg>
  );
}

export function PetSpeciesAvatar({
  type,
  active = false,
  className = 'w-8 h-8',
}: {
  type: PetType;
  active?: boolean;
  className?: string;
}) {
  if (type === 'dog') {
    return (
      <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
        <circle
          cx="20"
          cy="20"
          r="19"
          fill={active ? 'var(--pet-avatar-active, #FFFFFF)' : 'var(--accent-collar-soft)'}
        />
        <polygon points="9,18 12,8 18,14" fill="var(--pet-fur-dog-deep)" stroke="var(--pet-outline, #251F3A)" strokeWidth="1.4" strokeLinejoin="round" />
        <polygon points="31,18 28,8 22,14" fill="var(--pet-fur-dog-deep)" stroke="var(--pet-outline, #251F3A)" strokeWidth="1.4" strokeLinejoin="round" />
        <ellipse cx="20" cy="22" rx="10" ry="8.8" fill="var(--pet-fur-dog)" stroke="var(--pet-outline, #251F3A)" strokeWidth="1.4" />
        <path d="M12,23 Q15.5,18.5 20,20 Q24.5,18.5 28,23 Q25.5,30 20,30 Q14.5,30 12,23 Z" fill="var(--pet-fur-cream)" />
        <circle cx="16.5" cy="21" r="1.4" fill="var(--pet-ink, #1E1B2E)" />
        <circle cx="23.5" cy="21" r="1.4" fill="var(--pet-ink, #1E1B2E)" />
        <ellipse cx="20" cy="24.3" rx="1.8" ry="1.2" fill="var(--pet-ink, #1E1B2E)" />
      </svg>
    );
  }

  if (type === 'cat') {
    return (
      <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
        <circle
          cx="20"
          cy="20"
          r="19"
          fill={active ? 'var(--pet-avatar-active, #FFFFFF)' : 'var(--lilac-soft)'}
        />
        <polygon points="10,18 11,8.5 17,14.5" fill="var(--pet-fur-cat-patch)" stroke="var(--pet-outline, #251F3A)" strokeWidth="1.4" strokeLinejoin="round" />
        <polygon points="30,18 29,8.5 23,14.5" fill="var(--pet-fur-cat)" stroke="var(--pet-outline, #251F3A)" strokeWidth="1.4" strokeLinejoin="round" />
        <ellipse cx="20" cy="22.5" rx="9.8" ry="8.2" fill="var(--pet-fur-cat)" stroke="var(--pet-outline, #251F3A)" strokeWidth="1.4" />
        <circle cx="16.4" cy="21.5" r="1.4" fill="var(--pet-ink, #1E1B2E)" />
        <circle cx="23.6" cy="21.5" r="1.4" fill="var(--pet-ink, #1E1B2E)" />
        <polygon points="18.6,24 21.4,24 20,25.6" fill="var(--pet-blush)" />
        <path d="M10.5,23 L14.5,23.5 M29.5,23 L25.5,23.5" stroke="var(--pet-ink, #1E1B2E)" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle
        cx="20"
        cy="20"
        r="19"
        fill={active ? 'var(--pet-avatar-active, #FFFFFF)' : 'var(--state-success-soft)'}
      />
      <ellipse cx="15.5" cy="12" rx="2.8" ry="6.5" fill="var(--pet-fur-cream)" stroke="var(--pet-outline, #251F3A)" strokeWidth="1.4" />
      <ellipse cx="24.5" cy="12" rx="2.8" ry="6.5" fill="var(--pet-fur-cream)" stroke="var(--pet-outline, #251F3A)" strokeWidth="1.4" />
      <ellipse cx="20" cy="23.5" rx="9.5" ry="7.8" fill="var(--pet-fur-cream)" stroke="var(--pet-outline, #251F3A)" strokeWidth="1.4" />
      <circle cx="16.4" cy="22.2" r="1.4" fill="var(--pet-ink, #1E1B2E)" />
      <circle cx="23.6" cy="22.2" r="1.4" fill="var(--pet-ink, #1E1B2E)" />
      <circle cx="20" cy="24.8" r="1.5" fill="var(--pet-blush)" />
    </svg>
  );
}

export function LookupCompanionSvg({ className = 'w-32 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 144 108" className={className} aria-hidden="true">
      <ellipse cx="72" cy="95" rx="52" ry="9" fill="var(--pet-stage-cushion, #E4ECFA)" />
      {/* Clay Ticket Card */}
      <rect
        x="24"
        y="30"
        width="60"
        height="46"
        rx="14"
        fill="var(--surface-pure)"
        stroke="var(--border-clay)"
        strokeWidth="2.2"
      />
      <line x1="35" y1="45" x2="66" y2="45" stroke="var(--brand-teal)" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="35" y1="56" x2="57" y2="56" stroke="var(--border-strong)" strokeWidth="2.8" strokeLinecap="round" />
      {/* Peeking Kitty */}
      <polygon points="79,41 81,24 92,36" fill="var(--pet-fur-cat-patch)" stroke="var(--pet-outline, #251F3A)" strokeWidth="2.1" strokeLinejoin="round" />
      <polygon points="108,41 106,24 95,36" fill="var(--pet-fur-cat)" stroke="var(--pet-outline, #251F3A)" strokeWidth="2.1" strokeLinejoin="round" />
      <ellipse cx="93.5" cy="49" rx="16.5" ry="14.5" fill="var(--pet-fur-cat)" stroke="var(--pet-outline, #251F3A)" strokeWidth="2.1" />
      <circle cx="87.5" cy="47.5" r="2.1" fill="var(--pet-ink, #1E1B2E)" />
      <circle cx="99.5" cy="47.5" r="2.1" fill="var(--pet-ink, #1E1B2E)" />
      <polygon points="92,51 95,51 93.5,53" fill="var(--pet-blush)" />
      {/* Magnifier */}
      <circle cx="101" cy="73" r="12" fill="var(--brand-teal-soft)" stroke="var(--brand-teal)" strokeWidth="2.8" />
      <line x1="110" y1="81" x2="121" y2="91" stroke="var(--accent-collar)" strokeWidth="4.4" strokeLinecap="round" />
    </svg>
  );
}

export function PassSuccessPawBadge({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
      <circle cx="30" cy="30" r="27" fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.8" />
      <ellipse cx="30" cy="34.5" rx="8.5" ry="7" fill="#FFFFFF" />
      <circle cx="19" cy="25" r="3.4" fill="#FFFFFF" />
      <circle cx="25.5" cy="19.8" r="3.4" fill="#FFFFFF" />
      <circle cx="34.5" cy="19.8" r="3.4" fill="#FFFFFF" />
      <circle cx="41" cy="25" r="3.4" fill="#FFFFFF" />
      <circle cx="45" cy="44" r="9.5" fill="var(--state-success)" stroke="#FFFFFF" strokeWidth="2" />
      <path d="M40.5,44 L43.5,47 L49.5,41" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
