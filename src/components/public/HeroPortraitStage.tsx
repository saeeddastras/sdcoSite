"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Globe } from "lucide-react";

export interface HeroPortraitStageProps {
  imageUrl: string;
  objectPosition?: string;
  scale?: number;
  alt?: string;
  compact?: boolean;
  className?: string;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function FlutterLogoSvg({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M14.314 2L4 12.314L7.186 15.5L20.686 2H14.314Z" fill="#47C5FB" />
      <path d="M14.314 11.157L8.778 16.693L11.965 19.88L14.314 17.53L20.686 11.157H14.314Z" fill="#47C5FB" />
      <path d="M11.965 19.88L14.314 22.229H20.686L15.151 16.693L11.965 19.88Z" fill="#00569E" />
      <path d="M8.778 16.693L11.965 13.506L15.151 16.693L11.965 19.88L8.778 16.693Z" fill="#00B5F8" />
    </svg>
  );
}

function AndroidLogoSvg({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Antennas */}
      <path
        d="M8.4 4.2L7 2M15.6 4.2L17 2"
        stroke="#78C257"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Head */}
      <path
        d="M6.5 9.2C6.5 6.16 8.96 3.7 12 3.7C15.04 3.7 17.5 6.16 17.5 9.2H6.5Z"
        fill="#78C257"
      />
      {/* Eyes */}
      <circle cx="9.6" cy="6.9" r="0.8" fill="#FFFFFF" />
      <circle cx="14.4" cy="6.9" r="0.8" fill="#FFFFFF" />
      {/* Body */}
      <path
        d="M6.5 10.2H17.5V16.8C17.5 17.63 16.83 18.3 16 18.3H8C7.17 18.3 6.5 17.63 6.5 16.8V10.2Z"
        fill="#78C257"
      />
      {/* Arms */}
      <rect x="3.4" y="10.2" width="2.2" height="6.2" rx="1.1" fill="#78C257" />
      <rect x="18.4" y="10.2" width="2.2" height="6.2" rx="1.1" fill="#78C257" />
      {/* Legs */}
      <rect x="8.6" y="18" width="2.2" height="3.8" rx="1.1" fill="#78C257" />
      <rect x="13.2" y="18" width="2.2" height="3.8" rx="1.1" fill="#78C257" />
    </svg>
  );
}

/**
 * Strictly layered dynamic portrait stage.
 * Layer 1: Dynamic portrait <img> (swappable from Admin Panel with custom objectPosition & scale)
 * Layer 2: Multi-edge CSS mask-image feathering + soft studio #FAFAFC gradient fades (always preserved)
 * Layer 3: Independent floating tech badges (Flutter, Android, Web Development) + delicate white arc
 */
export function HeroPortraitStage({
  imageUrl,
  objectPosition = "center top",
  scale = 1,
  alt = "سعید دسترس — توسعه‌دهنده ارشد موبایل و وب",
  compact = false,
  className = "",
}: HeroPortraitStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgSrc, setImgSrc] = React.useState(imageUrl || "/images/hero-portrait.jpg");

  React.useEffect(() => {
    setImgSrc(imageUrl || "/images/hero-portrait.jpg");
  }, [imageUrl]);

  const safeScale =
    typeof scale === "number" && Number.isFinite(scale)
      ? Math.min(2, Math.max(0.8, scale))
      : 1;
  const safePosition = objectPosition || "center top";

  return (
    <div
      className={`relative w-full select-none ${
        compact ? "h-[320px] sm:h-[360px]" : "h-[360px] sm:h-[430px] lg:h-[490px]"
      } ${className}`}
    >
      {/* Subtle warm sand ambient glow behind portrait stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 w-[85%] h-[82%] rounded-full blur-2xl"
        style={{ background: "rgba(243, 232, 218, 0.8)" }}
      />

      {/* LAYER 1: Dynamic Portrait Container with CSS Alpha Edge Mask */}
      <div
        className="relative w-full h-full overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 16%, black 74%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 12%, black 74%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 16%, black 74%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 12%, black 74%, transparent 100%)",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imgSrc}
          alt={alt}
          onError={() => {
            if (imgSrc !== "/images/hero-portrait.jpg") {
              setImgSrc("/images/hero-portrait.jpg");
            }
          }}
          style={{
            objectPosition: safePosition,
            transform: `scale(${safeScale})`,
            transformOrigin: safePosition,
          }}
          className="h-full w-full object-cover transition-transform duration-300 ease-out"
        />

        {/* LAYER 2: Seamless Multi-Edge Soft Fade Overlay (Matched to #FAF6F0) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
        >
          {/* Strong smooth fade on right edge (blends into hero text area) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to left, #FAF6F0 0%, rgba(250, 246, 240, 0.92) 8%, rgba(250, 246, 240, 0.55) 20%, rgba(250, 246, 240, 0) 42%)",
            }}
          />
          {/* Strong smooth fade on bottom edge (blends above Services section) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, #FAF6F0 0%, rgba(250, 246, 240, 0.94) 10%, rgba(250, 246, 240, 0.5) 22%, rgba(250, 246, 240, 0) 38%)",
            }}
          />
          {/* Soft feather on top edge (blends under floating navbar) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, #FAF6F0 0%, rgba(250, 246, 240, 0.68) 7%, rgba(250, 246, 240, 0) 22%)",
            }}
          />
          {/* Soft feather on left edge (blends into warm ambient sand blob) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, #FAF6F0 0%, rgba(250, 246, 240, 0.72) 10%, rgba(250, 246, 240, 0) 30%)",
            }}
          />
        </div>
      </div>

      {/* Subtle curved white arc stroke behind floating tech badges */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 400"
        fill="none"
        className="pointer-events-none absolute -left-8 top-4 h-[88%] w-[220px] z-15"
      >
        <path
          d="M 18 28 C 145 95, 165 245, 34 365"
          stroke="rgba(255, 255, 255, 0.85)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      {/* LAYER 3: Fixed Floating Tech Badges (Independent of Portrait File) */}
      <div
        dir="ltr"
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 z-20 flex flex-col justify-center gap-3.5 ${
          compact ? "pl-1 sm:pl-2 scale-90 origin-left" : "pl-1 sm:pl-3 lg:-left-2"
        }`}
      >
        {/* Badge 1: Flutter (~3deg) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -16, rotate: 3 }}
          animate={{ opacity: 1, x: 0, rotate: 3 }}
          transition={{ duration: 0.45, delay: 0.14, ease: EASE_OUT }}
          className="ml-6 sm:ml-10 w-fit rounded-2xl bg-white/95 backdrop-blur-sm border border-slate-100/90 shadow-[0_12px_28px_rgba(17,24,39,0.08)] px-4 py-2.5 flex items-center gap-2.5"
        >
          <FlutterLogoSvg className="h-5 w-5 shrink-0" />
          <span className="text-sm font-bold text-[#111827] tracking-tight">
            Flutter
          </span>
        </motion.div>

        {/* Badge 2: Android (~-2deg) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -16, rotate: -2 }}
          animate={{ opacity: 1, x: 0, rotate: -2 }}
          transition={{ duration: 0.45, delay: 0.22, ease: EASE_OUT }}
          className="w-fit rounded-2xl bg-white/95 backdrop-blur-sm border border-slate-100/90 shadow-[0_12px_28px_rgba(17,24,39,0.08)] px-4 py-2.5 flex items-center gap-2.5"
        >
          <AndroidLogoSvg className="h-5 w-5 shrink-0" />
          <span className="text-sm font-bold text-[#111827] tracking-tight">
            Android
          </span>
        </motion.div>

        {/* Badge 3: Web Development (~2deg) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -16, rotate: 2 }}
          animate={{ opacity: 1, x: 0, rotate: 2 }}
          transition={{ duration: 0.45, delay: 0.3, ease: EASE_OUT }}
          className="ml-2 sm:ml-4 w-fit rounded-2xl bg-white/95 backdrop-blur-sm border border-slate-100/90 shadow-[0_12px_28px_rgba(17,24,39,0.08)] px-4 py-2.5 flex items-center gap-2.5"
        >
          <span className="h-6 w-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Globe className="h-4 w-4" />
          </span>
          <div className="flex flex-col leading-[1.15] text-left">
            <span className="text-[13px] font-bold text-[#111827]">Web</span>
            <span className="text-[12px] font-semibold text-[#111827]">
              Development
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
