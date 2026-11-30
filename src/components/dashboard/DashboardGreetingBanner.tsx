"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

type DashboardGreetingBannerProps = {
  userName: string;
};

export function DashboardGreetingBanner({ userName }: DashboardGreetingBannerProps) {
  const { t } = useLanguage();
  const firstName = userName.split(" ")[0] || "David";
  const [walletPop, setWalletPop] = useState(false);

  function triggerWalletPop() {
    setWalletPop(true);
    setTimeout(() => setWalletPop(false), 380);
  }

  return (
    <section className="relative overflow-hidden rounded-3xl border border-border/80 bg-surface px-6 py-6 sm:px-8 sm:py-7 shadow-xs">
      {/* Background panoramic fluid waves neatly framed inside the rounded-3xl hero card */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-full sm:w-[88%] lg:w-[72%] select-none overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_32%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_32%)]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 900 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 h-full w-full object-cover"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="gWave1" x1="0" y1="20" x2="900" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--hero-wave-1)" stopOpacity="0.95" />
              <stop offset="60%" stopColor="var(--hero-wave-2)" stopOpacity="0.85" />
              <stop offset="100%" stopColor="var(--hero-wave-3)" stopOpacity="0.75" />
            </linearGradient>
            <linearGradient id="gWave2" x1="100" y1="30" x2="900" y2="240" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--hero-wave-2)" stopOpacity="0.9" />
              <stop offset="100%" stopColor="var(--hero-wave-3)" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="gWave3" x1="300" y1="10" x2="900" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--hero-wave-soft)" stopOpacity="0.95" />
              <stop offset="100%" stopColor="var(--hero-wave-1)" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Top gentle flowing wave crest */}
          <path
            d="M0 50 C200 15 350 95 520 50 C680 15 780 70 900 30 V240 H0 Z"
            fill="url(#gWave3)"
          />

          {/* Middle fluid contour swooping under badge & behind wallet */}
          <path
            d="M80 115 C220 60 380 145 550 95 C700 50 800 110 900 75 V240 H80 Z"
            fill="url(#gWave1)"
          />

          {/* Foreground hill / pedestal supporting the wallet */}
          <path
            d="M360 170 C480 120 610 160 720 135 C810 115 850 140 900 130 V240 H360 Z"
            fill="url(#gWave2)"
          />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        {/* Left Column: Greeting & Copy */}
        <div className="max-w-md lg:max-w-xl space-y-2">
          <p className="text-sm sm:text-base font-semibold text-foreground-soft flex items-center gap-1.5">
            {t.hello}, {firstName}{" "}
            <span className="inline-block origin-[70%_70%] transition-transform duration-300 hover:rotate-12">
              👋
            </span>
          </p>
          <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold tracking-tight text-foreground font-sans leading-[1.18]">
            {t.heroTitleLine1} <br className="hidden sm:inline" />
            {t.heroTitleLine2}
          </h1>
          <p className="text-xs sm:text-sm text-muted leading-relaxed max-w-sm">
            {t.heroSubtitle}
          </p>
        </div>

        {/* Right Column: Interactive 3D Wallet & Coins on top, Health Status Pill Badge centered underneath */}
        <div className="relative flex flex-col items-center gap-2.5 shrink-0 sm:pr-4 lg:pr-6">
          {/* Interactive 3D Purple Wallet & Floating Golden Coins Illustration */}
          <button
            type="button"
            onClick={triggerWalletPop}
            aria-label="Ilustrasi dompet CFlow"
            className="group/wallet relative cursor-pointer select-none shrink-0 pt-2 outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-3xl"
          >
            {/* Floating Gold Coin 1 (top-left) */}
            <div
              className={`absolute -left-4 -top-1.5 size-7 sm:size-8 rounded-full bg-gradient-to-tr from-amber-500 via-amber-400 to-yellow-200 shadow-md border-2 border-yellow-100 flex items-center justify-center z-20 animate-float-slow transition-transform duration-300 ease-out group-hover/wallet:-translate-y-2.5 group-hover/wallet:-rotate-12 ${
                walletPop ? "-translate-y-4 scale-115 -rotate-18" : ""
              }`}
            >
              <div className="size-3.5 sm:size-4 rounded-full border border-amber-600/40 bg-amber-400/20" />
            </div>

            {/* Floating Gold Coin 2 (top-right) */}
            <div
              className={`absolute -right-3 -top-2 size-8 sm:size-9 rounded-full bg-gradient-to-tr from-amber-500 via-amber-400 to-yellow-200 shadow-md border-2 border-yellow-100 flex items-center justify-center rotate-12 z-20 animate-float-slow-delay transition-transform duration-300 ease-out group-hover/wallet:-translate-y-3 group-hover/wallet:rotate-24 ${
                walletPop ? "-translate-y-5 scale-115 rotate-30" : ""
              }`}
            >
              <div className="size-4 sm:size-4.5 rounded-full border border-amber-600/40 bg-amber-400/20" />
            </div>

            {/* 3D Purple Wallet SVG with tactile hover & click animation */}
            <div
              className={`relative size-24 sm:size-28 transition-transform duration-300 ease-out group-hover/wallet:-translate-y-1.5 group-hover/wallet:rotate-3 group-active/wallet:scale-95 ${
                walletPop ? "scale-105 -rotate-3" : ""
              }`}
            >
              <svg viewBox="0 0 140 125" fill="none" className="size-full overflow-visible">
                <defs>
                  <linearGradient id="wGradBody" x1="20" y1="20" x2="115" y2="110" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#6D3BD9" />
                    <stop offset="1" stopColor="#4A1F9E" />
                  </linearGradient>
                  <linearGradient id="wGradPocket" x1="25" y1="28" x2="110" y2="105" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#7E4BE8" />
                    <stop offset="1" stopColor="#582AB5" />
                  </linearGradient>
                  <linearGradient id="wGradFlap" x1="25" y1="18" x2="100" y2="65" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#8C58F7" />
                    <stop offset="1" stopColor="#6331C4" />
                  </linearGradient>
                  <linearGradient id="wGradStrap" x1="98" y1="50" x2="118" y2="82" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#5428B8" />
                    <stop offset="1" stopColor="#3A1485" />
                  </linearGradient>
                </defs>

                {/* Main Back Body (tilted ~ -8 deg, comfortably centered inside 140x125 box) */}
                <rect
                  x="20"
                  y="26"
                  width="92"
                  height="76"
                  rx="20"
                  fill="url(#wGradBody)"
                  transform="rotate(-8 66 64)"
                />

                {/* Front Pocket Layer */}
                <rect
                  x="24"
                  y="30"
                  width="90"
                  height="74"
                  rx="18"
                  fill="url(#wGradPocket)"
                  transform="rotate(-8 66 64)"
                />

                {/* Wallet Flap with smooth curve */}
                <path
                  d="M24 34 C24 25 32 20 40 20 H94 C102 20 108 25 108 34 V52 C108 59 102 64 96 64 H36 C29 64 24 59 24 52 V34 Z"
                  fill="url(#wGradFlap)"
                  transform="rotate(-8 66 64)"
                />

                {/* Side Strap Loop on right edge matching screenshot */}
                <path
                  d="M103 54 C111 53 118 60 117 69 C116 77 108 81 101 80"
                  stroke="url(#wGradStrap)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  transform="rotate(-8 66 64)"
                />

                {/* Golden Clasp Button with radial highlight */}
                <g transform="rotate(-8 66 64)">
                  <circle cx="83" cy="54" r="6.5" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="2.2" />
                  <circle cx="83" cy="54" r="3.2" fill="#D97706" />
                  <circle cx="81.2" cy="52.2" r="1.3" fill="#FFFFFF" opacity="0.9" />
                </g>
              </svg>
            </div>

            {/* Decorative Purple Leaf Sprig matching reference crop */}
            <div className="absolute top-14 -right-4 size-7 select-none pointer-events-none transition-transform duration-300 ease-out group-hover/wallet:rotate-12 group-hover/wallet:translate-x-0.5">
              <svg viewBox="0 0 28 28" fill="none" className="size-full">
                <path
                  d="M4 24 C10 22, 18 16, 24 6 C24 14, 18 22, 4 24 Z"
                  fill="#7c5dfa"
                  opacity="0.9"
                />
                <path
                  d="M8 26 C14 24, 20 20, 26 14 C26 20, 20 26, 8 26 Z"
                  fill="#5b3fc8"
                  opacity="0.7"
                />
              </svg>
            </div>
          </button>

          {/* Interactive Health Status Pill Badge positioned below the wallet icon */}
          <Link
            href="/ringkasan"
            className="group/badge flex items-center gap-2.5 rounded-full bg-white dark:bg-[#1a1438] px-4 py-2 text-xs font-semibold text-foreground shadow-sm border border-purple-100/80 dark:border-purple-800/40 shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md active:scale-95"
          >
            <span className="grid size-6 place-items-center rounded-full bg-emerald-500 text-white shrink-0 shadow-xs transition-transform duration-200 group-hover/badge:scale-110">
              <CheckCircle2 size={14} strokeWidth={2.8} />
            </span>
            <div className="leading-tight text-left">
              <p className="text-[12px] font-bold text-foreground font-sans">
                {t.healthTitle}
              </p>
              <p className="text-[11px] text-muted font-normal">
                {t.healthSubtitle}
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
