"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type Graduate = {
  id: "mary" | "eder";
  name: string;
  photo: string;
  photoAlt: string;
  career: string;
  logo: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
};

const graduates: Graduate[] = [
  {
    id: "eder",
    name: "Sbtte. Eder Luis Verduguez Zerda",
    photo: "/images/eder-actual.png",
    photoAlt: "Retrato de Eder Luis con uniforme de gala y fondo rojo original",
    career: "Ingeniería Comercial",
    logo: "/images/comercial.png",
    logoAlt: "Ingeniería Comercial",
    logoWidth: 1030,
    logoHeight: 377,
  },
  {
    id: "mary",
    name: "Sbtte. Mary Linda Verduguez Zerda",
    photo: "/images/mary-cmxn.jpg",
    photoAlt: "Retrato de Mary Linda con uniforme de gala y fondo rojo original",
    career: "Ingeniería Agroindustrial",
    logo: "/images/agro.png",
    logoAlt: "Ingeniería Agroindustrial",
    logoWidth: 1321,
    logoHeight: 399,
  },
];

const dust = [
  { x: -24, y: -12, size: 3 }, { x: 28, y: -19, size: 2 }, { x: -12, y: -34, size: 2.5 },
  { x: 38, y: -5, size: 2 }, { x: -39, y: -29, size: 1.8 }, { x: 15, y: -42, size: 2.2 },
];

function GraduatePortrait({
  graduate,
  delay,
  reduceMotion,
  onPhotoComplete,
}: {
  graduate: Graduate;
  delay: number;
  reduceMotion: boolean;
  onPhotoComplete: () => void;
}) {
  const [completionSent, setCompletionSent] = useState(false);

  const completePhoto = useCallback(() => {
    if (!completionSent) {
      setCompletionSent(true);
      onPhotoComplete();
    }
  }, [completionSent, onPhotoComplete]);

  return (
    <div className="graduate-portrait-wrap">
      <motion.figure
        className="graduate-portrait"
        initial={{ y: 24, scale: 0.96, opacity: 0, filter: "blur(4px)" }}
        animate={{ y: 0, scale: 1, opacity: 1, filter: "blur(0px)" }}
        transition={{
          duration: reduceMotion ? 0.01 : 2.45,
          delay: reduceMotion ? 0 : delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        onAnimationComplete={completePhoto}
        aria-label={graduate.photoAlt}
      >
        <div className="graduate-portrait-mat">
          <div className={`graduate-portrait-image graduate-portrait-image--${graduate.id}`}>
            <Image
              src={graduate.photo}
              alt={graduate.photoAlt}
              fill
              sizes="(max-width: 640px) 44vw, 320px"
              priority
            />
          </div>
        </div>
        <span className="portrait-glint" aria-hidden="true" />
      </motion.figure>

      <div className="portrait-dust" aria-hidden="true">
        {dust.map((particle, index) => (
          <motion.span
            key={`${graduate.id}-${index}`}
            className="portrait-dust-particle"
            style={{ width: particle.size, height: particle.size, left: "50%", top: "52%" }}
            initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
            animate={{ opacity: [0, 0.7, 0], x: particle.x, y: particle.y, scale: [0.5, 1, 0.3] }}
            transition={{ duration: reduceMotion ? 0.01 : 1.4, delay: delay + 1.5 + index * 0.055, ease: "easeOut" }}
          />
        ))}
      </div>
    </div>
  );
}

export default function GraduateEnvelopeShowcase() {
  const reduceMotion = Boolean(useReducedMotion());
  const [completed, setCompleted] = useState([false, false]);
  const [namesVisible, setNamesVisible] = useState(false);

  useEffect(() => {
    if (completed[0] && completed[1]) setNamesVisible(true);
  }, [completed]);

  const markComplete = useCallback((index: number) => {
    setCompleted((current) => current.map((value, itemIndex) => itemIndex === index || value));
  }, []);

  return (
    <div className="mx-auto w-full max-w-[760px]">
      <div className="graduate-portrait-pair" aria-label="Retratos de los graduados">
        {graduates.map((graduate, index) => (
          <GraduatePortrait
            key={graduate.id}
            graduate={graduate}
            delay={reduceMotion ? 0 : index * 0.48}
            reduceMotion={reduceMotion}
            onPhotoComplete={() => markComplete(index)}
          />
        ))}
      </div>

      <AnimatePresence>
        {namesVisible && (
          <motion.div
            className="graduates-reveal mt-8"
            initial={reduceMotion ? false : { opacity: 0, y: 16, filter: "blur(3px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: reduceMotion ? 0.01 : 0.9, ease: "easeOut" }}
          >
            <p className="font-display text-3xl text-[#18315a] sm:text-4xl">Egreso EMI 2026</p>
            <div className="graduate-name-list mx-auto mt-5 max-w-xl text-left">
              <div className="ornate-rule mx-auto" aria-hidden="true" />
              {graduates.slice().reverse().map((graduate) => (
                <article key={graduate.id} className="hero-graduate-row flex items-center justify-between gap-4 px-2 py-4 sm:px-5">
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-[clamp(1.05rem,4.4vw,1.65rem)] leading-tight text-[#182746]">{graduate.name}</h2>
                    <p className="graduate-career mt-1 text-center text-[8px] uppercase tracking-[.17em] text-[#727b88] sm:text-[9px]">{graduate.career}</p>
                  </div>
                  <Image
                    src={graduate.logo}
                    alt={graduate.logoAlt}
                    width={graduate.logoWidth}
                    height={graduate.logoHeight}
                    className={`career-mark ${graduate.id === "mary" ? "career-mark--agro" : "career-mark--comercial"}`}
                  />
                </article>
              ))}
              <div className="ornate-rule mx-auto" aria-hidden="true" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
