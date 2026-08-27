import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HoneycombBackground } from './components/HoneycombBackground';
import { FullscreenCountdown } from './components/FullscreenCountdown';
import { Screen3 } from './components/Screen3';
import { AppProvider } from './context/AppContext';

function AppContent() {
  const [showCountdown, setShowCountdown] = useState<boolean>(true);

  return (
    <HoneycombBackground>
      <div className="relative flex-1 overflow-hidden flex flex-col">
        <AnimatePresence mode="wait">
          {/* 5-SECOND FULLSCREEN COUNTDOWN BEFORE QUESTION 1 */}
          {showCountdown ? (
            <FullscreenCountdown
              key="countdown"
              initialSeconds={5}
              onComplete={() => setShowCountdown(false)}
            />
          ) : (
            /* DIRECT 8-QUESTION SPELLING PRACTICE VIEW (NO HEADER, NO FOOTER) */
            <motion.div
              key="practice"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="flex-1 flex flex-col"
            >
              <Screen3
                onRestart={() => {
                  setShowCountdown(true);
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </HoneycombBackground>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
