"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import EnvelopeIntro from "@/components/envelope-intro";
import InvitationPage from "@/components/invitation-page";

export default function InvitationExperience() {
  const [isRevealed, setIsRevealed] = useState(false);
  const musicRef = useRef<HTMLAudioElement>(null);

  const startMusic = useCallback(() => {
    const audio = musicRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    void audio.play().catch(() => {
      // Playback is initiated directly by the seal tap to satisfy browser autoplay rules.
    });
  }, []);

  const reveal = useCallback(() => setIsRevealed(true), []);

  return (
    <>
      <audio ref={musicRef} src="/audio/djo-end-of-beginning.mp3" preload="auto" />
      {isRevealed && <InvitationPage />}
      <AnimatePresence>{!isRevealed && <EnvelopeIntro onOpen={startMusic} onComplete={reveal} />}</AnimatePresence>
    </>
  );
}
