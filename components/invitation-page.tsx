"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, CalendarDays, Check, MapPin } from "lucide-react";
import EventCountdown from "@/components/event-countdown";
import GraduateEnvelopeShowcase from "@/components/graduate-envelope-showcase";
import { eventDetails } from "@/lib/event";

const gallery = [
  {
    src: "/images/familia-eder-recepcion.png",
    alt: "Eder junto a sus padres en una celebración académica",
    caption: "Un orgullo para toda la familia",
    shape: "gallery-tall",
  },
  {
    src: "/images/graduados-juntos.jpeg",
    alt: "Mary y Eder juntos frente al auditorio de la EMI",
    caption: "Un camino recorrido juntos",
    shape: "gallery-short",
  },
  {
    src: "/images/familia-mary.jpeg",
    alt: "Mary junto a sus padres durante su graduación",
    caption: "La alegría de compartirlo",
    shape: "gallery-short",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "show"}
      viewport={{ once: true, amount: 0.18 }}
    >
      {children}
    </motion.div>
  );
}

export default function InvitationPage() {
  const whatsappUrl = `https://wa.me/${eventDetails.whatsapp}?text=${encodeURIComponent("¡Hola! Confirmo mi asistencia al acto de egreso de Mary Linda y Eder Luis Verduguez Zerda, el 21/12/2026 a las 17:00. ¡Muchas gracias por la invitación!")}`;

  return (
    <motion.main
      className="invitation-page min-h-screen overflow-hidden text-[#181715]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.15, ease: "easeOut" }}
    >
      <section className="invitation-hero relative flex min-h-[86svh] items-center justify-center px-5 py-20 text-center sm:px-6 sm:py-24">
        <div className="hero-glow" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-3xl">
          <motion.div className="emi-hero-logo mx-auto mb-4 w-[min(78vw,330px)]" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.8 }}>
            <Image src="/images/emi-full-color.png" alt="Escuela Militar de Ingeniería Mcal. Antonio José de Sucre" width={1615} height={720} priority className="h-auto w-full object-contain" />
          </motion.div>
          <motion.h1 className="mt-5 font-display text-[clamp(3.7rem,15vw,8.5rem)] font-normal leading-[.82] tracking-[-.055em] text-[#8b6b37]" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.38, duration: 1.05, ease: "easeOut" }}>
            Nuestra <em className="text-[#8b6b37]">Graduación</em>
          </motion.h1>
          <motion.div className="mt-8 sm:mt-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.9 }}>
            <GraduateEnvelopeShowcase />
          </motion.div>
        </div>
      </section>

      <section className="story-section px-6 py-20 sm:py-28">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="parents-signature mx-auto mb-10 max-w-xl py-7">
            <div className="ornate-rule mx-auto mb-5 max-w-md" aria-hidden="true" />
            <p className="text-[13px] uppercase tracking-[.3em] text-[#8b6b37]">Padres</p>
            <p className="mt-3 font-display text-2xl text-[#182746]">Edelmiro Verduguez Q.</p>
            <p className="font-display text-2xl text-[#182746]">María Luz Zerda A.</p>
            <div className="ornate-rule mx-auto mt-5 max-w-md" aria-hidden="true" />
          </div>

          <p className="invitation-lead mt-5 text-xs uppercase tracking-[.24em] text-[#263957] sm:text-sm">Tenemos el honor de invitarle a la</p>
          <h2 className="editorial-heading mt-3 text-[#8b6b37]">Graduación de nuestros hijos</h2>

          <div className="invitation-message mx-auto mt-10 max-w-2xl space-y-5 text-center text-[#354156]">
            <p>Con profundo orgullo y gratitud, compartimos la culminación de una etapa marcada por la disciplina, el esfuerzo y la perseverancia.</p>
            <p>Después de años de dedicación y compromiso, nuestros hijos alcanzan una de las metas más importantes de sus vidas al culminar sus carreras en la Escuela Militar de Ingeniería.</p>
            <p>Nos sentiríamos profundamente honrados de contar con su presencia para acompañarnos en este momento tan especial y celebrar juntos este importante acontecimiento familiar.</p>
          </div>
          <blockquote className="mx-auto mt-8 max-w-xl font-display text-xl italic leading-relaxed text-[#8b6b37] sm:text-2xl">
            “El éxito es la suma de la disciplina, la perseverancia y el valor de nunca renunciar a los sueños.”
          </blockquote>
        </Reveal>
      </section>

      <section className="celebration-section px-6 py-20 sm:py-28" id="celebracion">
        <Reveal className="mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="editorial-heading mt-5 text-[#8b6b37]">Detalles de la ceremonia</h2>
          </div>
          <EventCountdown />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <article className="event-detail rounded-xl border border-[#b99a5a]/25 bg-white/65 p-6 sm:p-8">
              <CalendarDays size={19} strokeWidth={1.3} className="text-[#8b6b37]" />
              <p className="event-detail-label mt-5 uppercase text-[#737b89]">Fecha y hora</p>
              <h3 className="mt-2 font-display text-3xl text-[#182746]">21 de diciembre de 2026</h3>
              <p className="mt-1 text-base text-[#59647a]">{eventDetails.time} · Hora de inicio</p>
            </article>
            <article className="event-detail rounded-xl border border-[#b99a5a]/25 bg-white/65 p-6 sm:p-8">
              <MapPin size={19} strokeWidth={1.3} className="text-[#8b6b37]" />
              <p className="event-detail-label mt-5 uppercase text-[#737b89]">Ubicación</p>
              <h3 className="mt-2 font-display text-2xl text-[#182746]">{eventDetails.venue}</h3>
              <p className="mt-1 text-base text-[#59647a]">Cochabamba, Bolivia</p>
              <a className="map-button mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#b99a5a]/50 px-5 text-[11px] uppercase tracking-[.12em] text-[#6f562b] transition hover:bg-[#f3eddf]" href={eventDetails.mapUrl} target="_blank" rel="noreferrer">
                <MapPin size={13} /> Ver ubicación <ArrowUpRight size={12} />
              </a>
            </article>
          </div>
          <div className="mt-10 text-center">
            <a className="rsvp-button inline-flex min-h-12 w-full max-w-sm items-center justify-center gap-2 rounded-full px-7 text-[10px] uppercase tracking-[.16em] transition hover:brightness-105" href={whatsappUrl} target="_blank" rel="noreferrer">
              <Check size={14} /> Confirmar Asistencia <ArrowUpRight size={13} />
            </a>
          </div>
        </Reveal>
      </section>

      <section className="gallery-section px-6 py-20 sm:py-28">
        <Reveal className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <h2 className="editorial-heading mt-5 text-[#8b6b37]">Un capítulo inolvidable</h2>
          </div>
          <div className="photo-gallery grid gap-3 sm:grid-cols-3">
            {gallery.map((photo) => (
              <figure key={photo.src} className={`gallery-photo ${photo.shape}`}>
                <div className="gallery-image" role="img" aria-label={photo.alt} style={{ backgroundImage: `linear-gradient(180deg,transparent 52%,rgba(12,12,11,.68)),url("${photo.src}")` }} />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="closing-section px-6 py-16 text-center sm:py-20">
        <Reveal className="mx-auto max-w-2xl">
          <div className="ornate-rule mx-auto mb-6 w-24" aria-hidden="true" />
          <p className="mt-5 font-display text-3xl italic text-[#182746]">¡Será un honor contar con su presencia!</p>
        </Reveal>
      </section>
    </motion.main>
  );
}
