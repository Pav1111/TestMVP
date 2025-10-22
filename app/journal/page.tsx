"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useJournalStore } from "@/store/journal-store";
import Link from "next/link";
import { BreathingWidget } from "@/components/breathing";
import { VoiceRecorder } from "@/components/voice-recorder";

export default function JournalPage() {
  const [texte, setTexte] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const ajouterEntree = useJournalStore((s) => s.ajouterEntree);

  const enregistrer = () => {
    if (!texte.trim()) return;
    ajouterEntree(texte.trim());
    setTexte("");
    setConfirmation("Entrée enregistrée. Tu as fait un pas vers le mieux-être ✨");
    setTimeout(() => setConfirmation(""), 3000);
  };

  const handleVoiceTranscription = (transcript: string) => {
    setTexte(prev => prev + (prev ? " " : "") + transcript);
  };

  return (
    <motion.section 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="min-h-screen"
    >
      <h1 className="text-3xl font-semibold mb-6 text-slate-800 dark:text-slate-100">
        Exprime-toi librement 💭
      </h1>
      
      <div className="card p-6">
        <div className="relative">
          <textarea
            className="w-full min-h-56 p-4 rounded-xl bg-white/70 dark:bg-slate-800/70 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200 resize-none"
            placeholder="Écris ici ce que tu ressens…"
            value={texte}
            onChange={(e) => setTexte(e.target.value)}
          />
          
          {/* Bouton microphone */}
          <div className="absolute top-3 right-3">
            <VoiceRecorder 
              onTranscription={handleVoiceTranscription}
              disabled={false}
            />
          </div>
        </div>

        {/* Boutons d'action */}
        <div className="mt-6 grid gap-3">
          <button 
            onClick={enregistrer} 
            className="btn-primary text-lg py-3"
            disabled={!texte.trim()}
          >
            💾 Enregistrer mon entrée
          </button>
          
          <div className="grid grid-cols-2 gap-3">
            <Link 
              href="/conseils" 
              className="btn-glass text-center py-3"
              style={{ opacity: texte.trim() ? 1 : 0.5 }}
            >
              💡 Nos conseils
            </Link>
            
            <button 
              className="btn-glass py-3"
              onClick={() => {
                const breathingWidget = document.querySelector('[data-breathing-widget]');
                if (breathingWidget) {
                  breathingWidget.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              🧘 Respiration guidée
            </button>
          </div>
        </div>

        {/* Message de confirmation */}
        {confirmation && (
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 text-green-700 dark:text-green-300 text-center font-medium"
          >
            {confirmation}
          </motion.p>
        )}
      </div>

      {/* Widget de respiration */}
      <div data-breathing-widget>
        <BreathingWidget />
      </div>
    </motion.section>
  );
}


