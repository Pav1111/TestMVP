"use client";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useJournalStore, analyseLocale, EmotionLabel } from "@/store/journal-store";

type ApiResponse = {
  emotions: { label: EmotionLabel; emoji: string }[];
  analyse: string;
  suggestions: string[];
  score: number;
};

export default function IAReflectPage() {
  const entrees = useJournalStore((s) => s.entrees);
  const enregistrerAnalyse = useJournalStore((s) => s.enregistrerAnalyse);
  const last = useMemo(() => entrees[0], [entrees]);
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function run() {
      if (!last) return;
      setLoading(true);
      setError(null);
      try {
        // Tente l’API interne, sinon bascule sur l’analyse locale
        const res = await fetch("/api/analyse", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ texte: last.texte }),
        });
        if (!res.ok) throw new Error("API indisponible");
        const json: ApiResponse = await res.json();
        setData(json);
        enregistrerAnalyse(last.id, json);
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
        setError(
          "Analyse IA distante indisponible. Utilisation d’une estimation locale."
        );
      } finally {
        setLoading(false);
      }
    }
    run();
  }, [last, enregistrerAnalyse]);

  return (
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-2xl font-semibold mb-4">Analyse de ton ressenti 🤖</h1>
      {!last ? (
        <p className="card p-4">Aucune entrée trouvée. Écris d’abord dans le journal.</p>
      ) : (
        <div className="grid gap-4">
          {loading && <p className="card p-4">Analyse en cours…</p>}
          {error && <p className="card p-4 text-amber-800 dark:text-amber-300">{error}</p>}
          {data && (
            <>
              <div className="card p-4">
                <h2 className="font-semibold mb-2">Émotions détectées</h2>
                <div className="flex flex-wrap gap-2">
                  {data.emotions.map((e, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-white/80 dark:bg-slate-700/70">
                      {e.emoji} {e.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card p-4">
                <h2 className="font-semibold mb-2">Analyse bienveillante</h2>
                <p>{data.analyse} 💪</p>
              </div>

              <div className="card p-4">
                <h2 className="font-semibold mb-2">Suggestions</h2>
                <ul className="list-disc pl-5 space-y-1">
                  {data.suggestions.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      )}
    </motion.section>
  );
}







