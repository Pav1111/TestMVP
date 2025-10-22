"use client";
import { useEffect, useMemo, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useJournalStore, analyseLocale, EmotionLabel } from "@/store/journal-store";
import Link from "next/link";

type ApiResponse = {
  emotions: { label: EmotionLabel; emoji: string }[];
  analyse: string;
  suggestions: string[];
  score: number;
};

export default function ConseilsPage() {
  const entrees = useJournalStore((s) => s.entrees);
  const enregistrerAnalyse = useJournalStore((s) => s.enregistrerAnalyse);
  const last = useMemo(() => entrees[0], [entrees]);
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastAnalyzedId, setLastAnalyzedId] = useState<string | null>(null);

  // Fonction stable pour l'analyse
  const runAnalysis = useCallback(async () => {
    if (!last) return;
    
    // Vérifier si cette entrée a déjà été analysée
    if (lastAnalyzedId === last.id) return;
    
    setLoading(true);
    setError(null);
    try {
      // Tente l'API interne, sinon bascule sur l'analyse locale
      // Passe jusqu'à 5 entrées précédentes pour fournir du contexte à l'IA
      const autres = entrees.slice(1, 6).map((e) => ({
        texte: e.texte,
        emotions: e.emotions?.map((x) => x.label) ?? [],
      }));

      const res = await fetch("/api/analyse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texte: last.texte, contexte: autres }),
      });
      if (!res.ok) throw new Error("API indisponible");
      const json: ApiResponse = await res.json();
      setData(json);
      enregistrerAnalyse(last.id, json);
      setLastAnalyzedId(last.id);
    } catch (e) {
      const local = analyseLocale(last.texte);
      const fallback: ApiResponse = {
        emotions: local.emotions,
        analyse: local.analyse,
        suggestions: local.suggestions,
        score: local.score,
      };
      setData(fallback);
      enregistrerAnalyse(last.id, fallback);
      setLastAnalyzedId(last.id);
      setError(
        "Analyse IA distante indisponible. Utilisation d'une estimation locale."
      );
    } finally {
      setLoading(false);
    }
  }, [last, enregistrerAnalyse]); // Retirer lastAnalyzedId des dépendances

  useEffect(() => {
    // Reset lastAnalyzedId quand une nouvelle entrée arrive
    if (last && lastAnalyzedId !== last.id) {
      setLastAnalyzedId(null);
    }
  }, [last, lastAnalyzedId]);

  useEffect(() => {
    runAnalysis();
  }, [runAnalysis]);

  const getEmotionColor = (emotion: string) => {
    const colors: { [key: string]: string } = {
      joie: "bg-yellow-100 text-yellow-800 border-yellow-200",
      tristesse: "bg-blue-100 text-blue-800 border-blue-200",
      colère: "bg-red-100 text-red-800 border-red-200",
      peur: "bg-purple-100 text-purple-800 border-purple-200",
      stress: "bg-orange-100 text-orange-800 border-orange-200",
      apaisement: "bg-green-100 text-green-800 border-green-200",
      solitude: "bg-gray-100 text-gray-800 border-gray-200",
      fatigue: "bg-indigo-100 text-indigo-800 border-indigo-200",
      sérénité: "bg-emerald-100 text-emerald-800 border-emerald-200",
      espoir: "bg-pink-100 text-pink-800 border-pink-200",
      confusion: "bg-slate-100 text-slate-800 border-slate-200",
      inconnu: "bg-neutral-100 text-neutral-800 border-neutral-200",
    };
    return colors[emotion] || colors.inconnu;
  };

  return (
    <motion.section 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="min-h-screen"
    >
      <div className="flex items-center gap-4 mb-6">
        <Link 
          href="/journal" 
          className="btn-glass px-3 py-2"
        >
          ← Revenir au Journal
        </Link>
        <h1 className="text-3xl font-semibold text-slate-800 dark:text-slate-100">
          Analyse de ton ressenti 💫
        </h1>
      </div>

      {!last ? (
        <div className="card p-6 text-center">
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            Aucune entrée trouvée. Écris d'abord dans le journal pour recevoir des conseils personnalisés.
          </p>
          <Link href="/journal" className="btn-primary">
            ✍️ Commencer à écrire
          </Link>
        </div>
      ) : (
        <div className="grid gap-6">
          {/* Loading state */}
          {loading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="card p-6 text-center"
            >
              <div className="flex items-center justify-center gap-3">
                <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-slate-600 dark:text-slate-400">
                  Analyse en cours…
                </p>
              </div>
            </motion.div>
          )}

          {/* Error message */}
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800"
            >
              <p className="text-amber-800 dark:text-amber-300 text-sm">
                {error}
              </p>
            </motion.div>
          )}

          {/* Results */}
          {data && (
            <>
              {/* Carte émotions */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="card p-6"
              >
                <h2 className="text-xl font-semibold mb-4 text-slate-800 dark:text-slate-100">
                  Émotions détectées
                </h2>
                <div className="flex flex-wrap gap-3">
                  {data.emotions.map((emotion, i) => (
                    <motion.span 
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      className={`px-4 py-2 rounded-full border-2 font-medium ${getEmotionColor(emotion.label)}`}
                    >
                      {emotion.emoji} {emotion.label}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              {/* Carte analyse */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="card p-6"
              >
                <h2 className="text-xl font-semibold mb-4 text-slate-800 dark:text-slate-100">
                  Analyse bienveillante
                </h2>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                  {data.analyse}
                </p>
              </motion.div>

              {/* Carte suggestions */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="card p-6"
              >
                <h2 className="text-xl font-semibold mb-4 text-slate-800 dark:text-slate-100">
                  Suggestions personnalisées
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  Basées sur ton entrée du {new Date(last.dateIso).toLocaleDateString('fr-FR', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
                <ul className="space-y-3">
                  {data.suggestions.map((suggestion, i) => (
                    <motion.li 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="flex items-start gap-3 p-3 rounded-lg bg-white/50 dark:bg-slate-700/50"
                    >
                      <span className="text-lg">💡</span>
                      <span className="text-slate-700 dark:text-slate-300">
                        {suggestion}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </>
          )}
        </div>
      )}
    </motion.section>
  );
}
