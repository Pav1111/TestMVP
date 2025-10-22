"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type EmotionLabel = "joie" | "tristesse" | "colère" | "peur" | "stress" | "apaisement" | "solitude" | "fatigue" | "sérénité" | "espoir" | "confusion" | "inconnu";

export interface JournalEntry {
  id: string;
  texte: string;
  dateIso: string; // ISO string
  // Résultats IA facultatifs
  emotions?: { label: EmotionLabel; emoji: string }[];
  analyse?: string;
  score?: number; // -1 à 1 pour le graphique
}

interface JournalState {
  entrees: JournalEntry[];
  ajouterEntree: (texte: string) => JournalEntry;
  supprimerTout: () => void;
  enregistrerAnalyse: (id: string, data: Partial<JournalEntry>) => void;
}

export const useJournalStore = create<JournalState>()(
  persist(
    (set, get) => ({
      entrees: [],
      ajouterEntree: (texte: string) => {
        const entry: JournalEntry = {
          id: crypto.randomUUID(),
          texte,
          dateIso: new Date().toISOString(),
        };
        set({ entrees: [entry, ...get().entrees] });
        return entry;
      },
      supprimerTout: () => set({ entrees: [] }),
      enregistrerAnalyse: (id, data) =>
        set({
          entrees: get().entrees.map((e) => (e.id === id ? { ...e, ...data } : e)),
        }),
    }),
    {
      name: "serenity-journal-v1",
    }
  )
);

// Heuristique locale au cas où l'API n'est pas disponible
export function analyseLocale(texte: string) {
  const t = texte.toLowerCase();
  let score = 0;
  const adds = (w: string, s: number) => {
    const count = t.split(w).length - 1;
    score += count * s;
  };
  
  // Mots négatifs
  adds("stress", -0.3);
  adds("anxi", -0.4);
  adds("peur", -0.4);
  adds("triste", -0.5);
  adds("colère", -0.4);
  adds("fatigue", -0.3);
  adds("seul", -0.3);
  adds("confus", -0.2);
  adds("perdu", -0.3);
  adds("désespér", -0.4);
  
  // Mots positifs
  adds("calme", 0.3);
  adds("mieux", 0.3);
  adds("merci", 0.2);
  adds("joie", 0.4);
  adds("heureux", 0.4);
  adds("content", 0.3);
  adds("espoir", 0.3);
  adds("confiance", 0.3);
  adds("sérén", 0.3);
  adds("apais", 0.3);
  
  score = Math.max(-1, Math.min(1, score));

  const emotions: { label: EmotionLabel; emoji: string }[] = [];
  if (t.match(/triste|chagrin|larme|pleur|d[ée]prim|d[ée]press/)) emotions.push({ label: "tristesse", emoji: "😔" });
  if (t.match(/anxi|angoiss|stress|tendu|nerveux|panique/)) emotions.push({ label: "stress", emoji: "😥" });
  if (t.match(/col[eè]re|f[âa]ch|énerv|rage/)) emotions.push({ label: "colère", emoji: "😡" });
  if (t.match(/peur|inqui|panique|terrif/)) emotions.push({ label: "peur", emoji: "😨" });
  if (t.match(/seul|isol[ée]|abandon|délaiss/)) emotions.push({ label: "solitude", emoji: "🫥" });
  if (t.match(/calme|apais|s[eé]r[eé]n|zen|paisible/)) emotions.push({ label: "apaisement", emoji: "😌" });
  if (t.match(/fatigu|épuis|las/)) emotions.push({ label: "fatigue", emoji: "😴" });
  if (t.match(/joie|heureux|content|gai|sourire/)) emotions.push({ label: "joie", emoji: "😊" });
  if (t.match(/espoir|optimiste|confiance|mieux/)) emotions.push({ label: "espoir", emoji: "🌟" });
  if (t.match(/confus|perdu|perplexe|désorient/)) emotions.push({ label: "confusion", emoji: "🤔" });
  if (emotions.length === 0) emotions.push({ label: "inconnu", emoji: "🫶" });

  const analyse =
    score < -0.2
      ? "Tu traverses quelque chose de difficile en ce moment. Le simple fait d'écrire tes ressentis montre déjà ta force et ton courage. Tu n'es pas seul dans cette épreuve."
      : score > 0.2
      ? "Une belle énergie positive se dégage de tes mots. Continue à cultiver cette lumière intérieure et à t'écouter avec bienveillance."
      : "Tes émotions sont en mouvement, et c'est parfaitement normal. Tu fais déjà de ton mieux en prenant le temps de te connecter à ce que tu ressens.";

  // Suggestions personnalisées basées sur le contenu
  const suggestions: string[] = [];
  
  // Suggestions basées sur les émotions détectées
  if (emotions.some(e => e.label === "stress")) {
    suggestions.push("Pratique la respiration 4-7-8 : inspire 4 temps, retiens 7, expire 8");
  }
  if (emotions.some(e => e.label === "tristesse")) {
    suggestions.push("Écoute une musique douce qui te réconforte et pleure si tu en as besoin");
  }
  if (emotions.some(e => e.label === "colère")) {
    suggestions.push("Va marcher ou cours pour libérer cette énergie intense");
  }
  if (emotions.some(e => e.label === "solitude")) {
    suggestions.push("Appelle un proche ou écris-lui un message, même court");
  }
  if (emotions.some(e => e.label === "fatigue")) {
    suggestions.push("Offre-toi une pause de 20 minutes sans écran, juste pour te reposer");
  }
  if (emotions.some(e => e.label === "confusion")) {
    suggestions.push("Écris une liste simple de tes priorités du jour, une par une");
  }
  
  // Suggestions basées sur le contenu spécifique
  if (t.includes("travail") || t.includes("boulot")) {
    suggestions.push("Définis des pauses régulières dans ta journée de travail");
  }
  if (t.includes("famille") || t.includes("proche")) {
    suggestions.push("Prends le temps d'exprimer tes besoins à tes proches avec bienveillance");
  }
  if (t.includes("santé") || t.includes("malade")) {
    suggestions.push("Consulte un professionnel de santé si tes symptômes persistent");
  }
  if (t.includes("argent") || t.includes("financ")) {
    suggestions.push("Note tes dépenses du jour pour reprendre le contrôle de ton budget");
  }
  
  // Suggestions par défaut si aucune spécifique n'a été trouvée
  if (suggestions.length === 0) {
    suggestions.push("Prends 5 minutes pour respirer profondément et te recentrer");
    suggestions.push("Va marcher quelques minutes dehors, même juste autour de chez toi");
    suggestions.push("Écoute une musique apaisante ou une méditation guidée");
  }

  return { score, emotions, analyse, suggestions };
}








