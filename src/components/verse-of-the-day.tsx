
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { dailyVerses, type DailyVerse } from '@/lib/verse-of-the-day-data';
import { AnimatePresence, motion } from 'framer-motion';

const TRANSITION_DURATION_MS = 30000;

export function VerseOfTheDay() {
  const [verseIndex, setVerseIndex] = useState(0);
  const [animationKey, setAnimationKey] = useState(0);

  useEffect(() => {
    // This logic runs only on the client-side to prevent hydration mismatch.
    // Set initial verse based on time to make it feel fresh on each load.
    const start_index = Math.floor(new Date().getTime() / TRANSITION_DURATION_MS) % dailyVerses.length;
    setVerseIndex(start_index);
    setAnimationKey(prev => prev + 1);

    const interval = setInterval(() => {
      setVerseIndex(prevIndex => (prevIndex + 1) % dailyVerses.length);
      setAnimationKey(prev => prev + 1); // Reset animation
    }, TRANSITION_DURATION_MS);

    return () => clearInterval(interval);
  }, []);

  const verse = dailyVerses[verseIndex];

  if (!verse) {
    return null; // Or a skeleton loader
  }

  return (
    <div className="w-full relative">
      <Card className="shadow-lg border-primary/20 bg-card/90 transition-shadow duration-300 hover:shadow-primary/20 overflow-hidden">
        <CardContent className="p-8 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={verseIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              <p className="font-arabic text-4xl md:text-5xl text-primary" style={{ textShadow: "0 2px 12px hsl(var(--primary)/0.5)" }}>
                {verse.arabic}
              </p>
              <p className="text-xl md:text-2xl italic max-w-2xl mx-auto leading-relaxed text-foreground/90" style={{ textShadow: "rgba(0, 0, 0, 0.5) 0px 2px 8px" }}>
                "{verse.translation}"
                <span className="block text-lg mt-2 not-italic text-primary/80 font-semibold">({verse.reference})</span>
              </p>
            </motion.div>
          </AnimatePresence>
        </CardContent>
        <div key={animationKey} className="absolute bottom-0 left-0 h-1 bg-primary/50" style={{
          animation: `deplete ${TRANSITION_DURATION_MS / 1000}s linear forwards`
        }}></div>
        <style jsx>{`
            @keyframes deplete {
                from { width: 100%; }
                to { width: 0%; }
            }
        `}</style>
      </Card>
    </div>
  );
}
