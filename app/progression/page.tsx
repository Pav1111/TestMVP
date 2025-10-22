"use client";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useJournalStore } from "@/store/journal-store";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

export default function ProgressionPage() {
  const entrees = useJournalStore((s) => s.entrees);
  const supprimerTout = useJournalStore((s) => s.supprimerTout);
  const [confirm, setConfirm] = useState(false);

  const data = useMemo(() => {
    const items = [...entrees].reverse();
    return {
      labels: items.map((e) => new Date(e.dateIso).toLocaleDateString("fr-FR", { month: "2-digit", day: "2-digit" })),
      datasets: [
        {
          label: "Humeur (approx.)",
          data: items.map((e) => e.score ?? 0),
          fill: true,
          backgroundColor: "rgba(224, 195, 252, 0.2)",
          borderColor: "rgba(161, 196, 253, 1)",
          tension: 0.35,
          pointBackgroundColor: "rgba(194, 233, 251, 1)",
          pointBorderColor: "rgba(161, 196, 253, 1)",
          pointRadius: 4,
        },
      ],
    };
  }, [entrees]);

  // Calcul de la tendance
  const tendance = useMemo(() => {
    if (entrees.length < 2) return null;
    const scores = entrees.map(e => e.score ?? 0);
    const moyenne = scores.reduce((a, b) => a + b, 0) / scores.length;
    
    if (moyenne > 0.3) {
      return { text: "Tu progresses 🕊", color: "text-green-600 dark:text-green-400" };
    } else if (moyenne < -0.3) {
      return { text: "Courage, demain sera meilleur 💪", color: "text-blue-600 dark:text-blue-400" };
    } else {
      return { text: "Tu avances à ton rythme 🌱", color: "text-slate-600 dark:text-slate-400" };
    }
  }, [entrees]);

  return (
    <motion.section 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="min-h-screen"
    >
      <h1 className="text-3xl font-semibold mb-6 text-slate-800 dark:text-slate-100">
        Ton cheminement émotionnel 💗
      </h1>

      {/* Indicateur de tendance */}
      {tendance && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-4 mb-6 text-center"
        >
          <p className={`text-lg font-medium ${tendance.color}`}>
            {tendance.text}
          </p>
        </motion.div>
      )}

      {/* Graphique */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card p-6"
      >
        {entrees.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              Aucune entrée pour l'instant. Commence à écrire pour voir ton évolution !
            </p>
            <a href="/journal" className="btn-primary">
              ✍️ Commencer à écrire
            </a>
          </div>
        ) : (
          <Line
            data={data}
            options={{
              responsive: true,
              plugins: { 
                legend: { display: false },
                tooltip: {
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  titleColor: '#374151',
                  bodyColor: '#374151',
                  borderColor: 'rgba(161, 196, 253, 0.3)',
                  borderWidth: 1,
                }
              },
              scales: {
                y: { 
                  min: -1, 
                  max: 1, 
                  ticks: { 
                    stepSize: 0.5,
                    color: '#6B7280'
                  },
                  grid: {
                    color: 'rgba(107, 114, 128, 0.1)'
                  }
                },
                x: {
                  ticks: {
                    color: '#6B7280'
                  },
                  grid: {
                    color: 'rgba(107, 114, 128, 0.1)'
                  }
                }
              },
            }}
          />
        )}
      </motion.div>

      {/* Liste des entrées */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-6 card p-6"
      >
        <h2 className="text-xl font-semibold mb-4 text-slate-800 dark:text-slate-100">
          Tes entrées récentes
        </h2>
        {entrees.length === 0 ? (
          <p className="text-slate-600 dark:text-slate-400 text-center py-4">
            Aucune entrée pour l'instant.
          </p>
        ) : (
          <ul className="space-y-4">
            {entrees.map((e, index) => (
              <motion.li 
                key={e.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="p-4 rounded-xl bg-white/70 dark:bg-slate-800/70 border border-white/40 dark:border-slate-600/40"
              >
                <div className="flex justify-between items-start mb-2">
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {new Date(e.dateIso).toLocaleString("fr-FR", { 
                      dateStyle: "medium", 
                      timeStyle: "short" 
                    })}
                  </p>
                  {e.score !== undefined && (
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      e.score > 0.3 ? 'bg-green-100 text-green-800' :
                      e.score < -0.3 ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {e.score > 0 ? '+' : ''}{e.score.toFixed(1)}
                    </span>
                  )}
                </div>
                <p className="line-clamp-3 text-slate-700 dark:text-slate-300">
                  {e.texte}
                </p>
              </motion.li>
            ))}
          </ul>
        )}
      </motion.div>

      {/* Bouton de suppression */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6 flex justify-end"
      >
        {!confirm ? (
          <button 
            className="btn-glass text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20" 
            onClick={() => setConfirm(true)}
          >
            🗑 Supprimer mes données
          </button>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex gap-3"
          >
            <button 
              className="btn-glass" 
              onClick={() => setConfirm(false)}
            >
              Annuler
            </button>
            <button 
              className="btn-primary bg-red-500 hover:bg-red-600" 
              onClick={() => { 
                supprimerTout(); 
                setConfirm(false); 
              }}
            >
              Confirmer la suppression
            </button>
          </motion.div>
        )}
      </motion.div>
    </motion.section>
  );
}








