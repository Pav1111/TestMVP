"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type BreathingPhase = "inspire" | "retiens" | "expire" | "relache";
type Duration = 30 | 60 | 120;

const phases: { phase: BreathingPhase; duration: number; text: string }[] = [
  { phase: "inspire", duration: 4000, text: "Inspire…" },
  { phase: "retiens", duration: 2000, text: "Retiens…" },
  { phase: "expire", duration: 6000, text: "Expire…" },
  { phase: "relache", duration: 2000, text: "Relâche…" },
];

export function BreathingWidget() {
  const [open, setOpen] = useState(false);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [duration, setDuration] = useState<Duration>(60);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);

  const totalDuration = duration * 1000;
  const phase = phases[currentPhase];

  useEffect(() => {
    if (!open || !isActive) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        const newTime = prev - 100;
        if (newTime <= 0) {
          setCurrentPhase((prevPhase) => (prevPhase + 1) % phases.length);
          return phase.duration;
        }
        return newTime;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [open, isActive, phase.duration]);

  const startBreathing = () => {
    setIsActive(true);
    setTimeLeft(phase.duration);
    setCurrentPhase(0);
  };

  const stopBreathing = () => {
    setIsActive(false);
    setTimeLeft(0);
    setCurrentPhase(0);
  };

  const getScale = () => {
    switch (phase.phase) {
      case "inspire":
        return 1.3;
      case "retiens":
        return 1.3;
      case "expire":
        return 0.7;
      case "relache":
        return 0.7;
      default:
        return 1;
    }
  };

  const getOpacity = () => {
    switch (phase.phase) {
      case "inspire":
        return 0.8;
      case "retiens":
        return 0.6;
      case "expire":
        return 0.4;
      case "relache":
        return 0.2;
      default:
        return 0.6;
    }
  };

  return (
    <div className="mt-6">
      <button 
        className="btn-glass" 
        onClick={() => setOpen((o) => !o)}
      >
        🧘 {open ? "Fermer la respiration" : "Respiration guidée"}
      </button>
      
      <AnimatePresence>
        {open && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="card p-6 mt-4 text-center overflow-hidden"
          >
            {/* Contrôles de durée */}
            <div className="mb-6">
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                Durée de la session :
              </p>
              <div className="flex gap-2 justify-center">
                {([30, 60, 120] as Duration[]).map((dur) => (
                  <button
                    key={dur}
                    onClick={() => setDuration(dur)}
                    className={`px-3 py-1 rounded-lg text-sm transition-all ${
                      duration === dur
                        ? "bg-blue-500 text-white"
                        : "bg-white/70 text-slate-700 hover:bg-white"
                    }`}
                  >
                    {dur}s
                  </button>
                ))}
              </div>
            </div>

            {/* Cercle de respiration */}
            <div className="relative mb-6">
              <motion.div
                key={phase.phase}
                initial={{ scale: 0.7, opacity: 0.3 }}
                animate={{ 
                  scale: getScale(), 
                  opacity: getOpacity() 
                }}
                transition={{ 
                  duration: phase.duration / 1000, 
                  ease: "easeInOut" 
                }}
                className="w-40 h-40 rounded-full mx-auto relative"
                style={{
                  background: "linear-gradient(135deg, #E0C3FC 0%, #C2E9FB 50%, #A1C4FD 100%)",
                  boxShadow: `
                    0 0 40px rgba(224, 195, 252, 0.4),
                    0 0 80px rgba(194, 233, 251, 0.2),
                    inset 0 0 20px rgba(255, 255, 255, 0.3)
                  `
                }}
              />
              
              {/* Compteur de temps */}
              {isActive && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <span className="text-2xl font-bold text-slate-700 dark:text-slate-300">
                    {Math.ceil(timeLeft / 1000)}
                  </span>
                </motion.div>
              )}
            </div>

            {/* Texte de phase */}
            <motion.p 
              key={phase.text}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xl font-medium text-slate-700 dark:text-slate-300 mb-6"
            >
              {phase.text}
            </motion.p>

            {/* Boutons de contrôle */}
            <div className="flex gap-3 justify-center">
              {!isActive ? (
                <button 
                  onClick={startBreathing}
                  className="btn-primary"
                >
                  ▶️ Commencer
                </button>
              ) : (
                <button 
                  onClick={stopBreathing}
                  className="btn-glass"
                >
                  ⏸️ Pause
                </button>
              )}
            </div>

            {/* Instructions */}
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">
              Suis le rythme du cercle : inspire quand il grandit, expire quand il rétrécit
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}








