"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

const goldDust = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  x: ((index * 47) % 150) - 75,
  y: ((index * 31) % 130) - 90,
  delay: (index % 7) * 0.035,
  size: index % 4 === 0 ? 4 : 2.5,
}));

type EnvelopeIntroProps = { onOpen: () => void; onComplete: () => void };

export default function EnvelopeIntro({ onOpen, onComplete }: EnvelopeIntroProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [letterRaised, setLetterRaised] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpening) return;
    const liftTimer = window.setTimeout(() => setLetterRaised(true), reduceMotion ? 0 : 680);
    const finishTimer = window.setTimeout(onComplete, 3000);
    return () => {
      window.clearTimeout(liftTimer);
      window.clearTimeout(finishTimer);
    };
  }, [isOpening, onComplete, reduceMotion]);

  return (
      <motion.section
        key="envelope-intro"
        className="envelope-intro fixed inset-0 z-50 grid min-h-[100svh] place-items-center overflow-hidden px-5"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.015, filter: "blur(7px)" }}
        transition={{ duration: reduceMotion ? 0.01 : 0.9, ease: "easeInOut" }}
        aria-label="Invitación sellada"
      >
        <div className="intro-vignette" aria-hidden="true" />
        <motion.div
          className="reveal-light"
          aria-hidden="true"
          animate={isOpening ? { opacity: [0, 0.58, 0], scale: [0.6, 1.4, 1.9], x: "-50%", y: "-50%" } : { opacity: 0, scale: 0.6, x: "-50%", y: "-50%" }}
          transition={{ duration: reduceMotion ? 0.01 : 2.1, ease: "easeOut" }}
        />

        <div className="envelope-scene relative z-10 w-full max-w-[390px]" style={{ perspective: 1200 }}>
          <div className="envelope-halo" aria-hidden="true" />

          <motion.div
            className="envelope-paper absolute inset-0 z-[1] overflow-hidden rounded-[5px]"
            animate={letterRaised ? { y: "-88%", scale: 1.015, zIndex: 7 } : { y: "7%", scale: 0.96, zIndex: 1 }}
            transition={{ duration: reduceMotion ? 0.01 : 1.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="letter-inner flex h-full flex-col items-center justify-center px-5 text-center">
              <span className="letter-kicker">Una celebración especial</span>
              <span className="mt-3 font-display text-3xl italic text-[#f2ecdd]">Mary Linda &amp; Eder Luis</span>
              <span className="mt-3 h-px w-10 bg-[#d4bb84]/70" />
              <span className="mt-3 text-[9px] tracking-[.28em] text-[#e5d4a8]">21 · 12 · 2026</span>
            </div>
          </motion.div>

          <div className="envelope-back absolute inset-0 z-[2] rounded-[5px]" aria-hidden="true">
            <span className="envelope-fold envelope-fold--left" />
            <span className="envelope-fold envelope-fold--right" />
          </div>

          <motion.div
            className="envelope-front absolute inset-0 z-[4] rounded-[5px]"
            animate={letterRaised ? { opacity: 0.96 } : { opacity: 1 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.5 }}
            aria-hidden="true"
          />

          <motion.div
            className="envelope-flap absolute left-0 right-0 top-0 z-[5]"
            style={{ transformOrigin: "50% 0%", transformStyle: "preserve-3d" }}
            animate={isOpening ? { rotateX: -178, zIndex: 0 } : { rotateX: 0, zIndex: 5 }}
            transition={{ rotateX: { duration: reduceMotion ? 0.01 : 1.25, ease: [0.65, 0, 0.35, 1] }, zIndex: { delay: 0.5 } }}
            aria-hidden="true"
          />

          <div className="envelope-emboss absolute inset-3 z-[6] rounded-[2px] border border-[#bd9e61]/35" aria-hidden="true" />

          <div className="seal-position absolute left-1/2 top-[55%] z-20 -translate-x-1/2 -translate-y-1/2">
            <AnimatePresence>
              {!isOpening && (
                <motion.button
                  type="button"
                  className="wax-seal relative grid place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e7d39d]"
                  aria-label="Romper el sello y abrir la invitación"
                  onClick={() => {
                    onOpen();
                    setIsOpening(true);
                  }}
                  initial={{ scale: 1 }}
                  animate={{ scale: [1, 1.025, 1] }}
                  exit={{ scale: 0.78, opacity: 0, rotate: -7, filter: "blur(3px)" }}
                  transition={{ scale: { duration: 3.2, repeat: Infinity, ease: "easeInOut" }, exit: { duration: reduceMotion ? 0.01 : 0.42, ease: "easeOut" } }}
                >
                  <span className="wax-ring absolute inset-[6px] rounded-full" />
                  <span className="wax-face absolute inset-[12px] z-[1] rounded-full" aria-hidden="true" />
                  <Image
                    src="/images/emi-castillo.png"
                    alt="Emblema de la Escuela Militar de Ingeniería"
                    width={1675}
                    height={1129}
                    priority
                    className="relative z-10 h-auto w-[60%] object-contain"
                  />
                  <span className="wax-initials-caption absolute -bottom-7 whitespace-nowrap text-[8px] uppercase tracking-[.25em] text-[#493d30]">Toca para abrir</span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {isOpening && goldDust.map((particle) => (
              <motion.span
                key={particle.id}
                className="gold-particle absolute left-1/2 top-[55%] z-30 rounded-full"
                style={{ width: particle.size, height: particle.size }}
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.3 }}
                animate={{ opacity: [0, 0.9, 0], x: particle.x, y: particle.y, scale: [0.4, 1, 0.2] }}
                transition={{ duration: reduceMotion ? 0.01 : 1.45, delay: particle.delay, ease: "easeOut" }}
                aria-hidden="true"
              />
            ))}
          </AnimatePresence>
        </div>

      </motion.section>
  );
}
