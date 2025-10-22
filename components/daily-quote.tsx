"use client";
import { motion } from "framer-motion";

const quotes = [
  "Chaque jour est une nouvelle chance de prendre soin de soi 🌱",
  "La paix commence par un sourire intérieur 😌",
  "Prends le temps de respirer, tu mérites cette pause 🫧",
  "Tes émotions sont valides, même les plus difficiles 💙",
  "Le courage, c'est d'avoir peur mais d'avancer quand même 🦋",
  "Tu es plus fort que tu ne le crois, plus courageux que tu ne le sais ✨",
  "Chaque petit pas compte sur le chemin du mieux-être 🌟",
  "Il n'y a pas de honte à demander de l'aide, c'est un signe de sagesse 🤝",
  "Prends soin de ton corps, il est le seul endroit où tu dois vivre 🏠",
  "La gentillesse envers soi-même est le premier pas vers la guérison 💚",
  "Tu n'es pas seul dans cette tempête, même si elle semble immense 🌊",
  "Chaque respiration est une nouvelle opportunité de recommencer 🌸",
  "Il est normal de ne pas aller bien, l'important est de ne pas rester seul 🤗",
  "Tes efforts comptent, même les plus petits 🌱",
  "La vulnérabilité n'est pas une faiblesse, c'est du courage authentique 💪",
  "Prends le temps de célébrer tes petites victoires 🎉",
  "Tu mérites l'amour et la compassion, surtout de ta part 💕",
  "Chaque jour difficile est un jour de plus où tu as survécu 🌅",
  "Il n'y a pas de honte à prendre des pauses, c'est nécessaire ⏸️",
  "Tes émotions sont tes guides, écoute-les avec bienveillance 👂",
  "Tu es digne de bonheur, même dans les moments sombres 🌙",
  "La guérison n'est pas linéaire, chaque zigzag compte 📈",
  "Prends soin de ton mental comme tu prendrais soin d'un ami cher 🧠",
  "Il est courageux de reconnaître ses limites et de les respecter 🛡️",
  "Chaque matin est une nouvelle page blanche à écrire 📝",
  "Tu n'as pas besoin d'être parfait pour être aimé ❤️",
  "La patience avec soi-même est la plus grande forme d'amour 🕰️",
  "Tes cicatrices racontent une histoire de survie et de force 🏆",
  "Il est normal de pleurer, les larmes lavent l'âme 💧",
  "Tu es capable de surmonter plus que tu ne le crois 🌈",
  "Prends le temps de remercier ton corps pour tout ce qu'il fait 🙏",
  "La solitude peut être choisie, l'isolement peut être guéri 🤲",
  "Chaque respiration profonde est un acte d'amour envers soi-même 🫁",
  "Tu mérites de prendre de la place dans ce monde 🌍",
  "Il n'y a pas de honte à dire 'je ne vais pas bien' aujourd'hui 🗣️",
  "Tes rêves sont valides, même s'ils semblent lointains 🌠",
  "La guérison commence par l'acceptation de ce qui est 🕊️",
  "Tu es plus résilient que tu ne le crois, regarde tout ce que tu as traversé 💎",
  "Prends le temps de t'écouter, tu es ton meilleur guide 🧭",
  "Il est beau de vouloir aider les autres, mais n'oublie pas de t'aider aussi 🤲",
  "Chaque jour où tu te lèves est un jour de victoire 🏅",
  "Tu n'es pas défini par tes erreurs, mais par ta capacité à apprendre 📚",
  "La gentillesse envers soi-même rayonne vers les autres ☀️",
  "Prends le temps de célébrer qui tu es devenu 🌺",
  "Tes émotions sont tes alliées, même les plus difficiles 🤝",
  "Il n'y a pas de honte à avoir besoin de temps pour guérir ⏳",
  "Tu es digne de paix, même dans le chaos 🌸",
  "Chaque petit geste de soin envers soi compte 💝",
  "Tu n'es pas seul, même dans tes moments les plus sombres 🤗",
  "La vulnérabilité est le berceau de l'amour et de la connexion 💞"
];

export function DailyQuote() {
  const today = new Date().getDate();
  const quote = quotes[today % quotes.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="mt-6 p-4 glass rounded-xl text-center"
    >
      <p className="text-slate-700 dark:text-slate-300 italic text-sm leading-relaxed">
        "{quote}"
      </p>
    </motion.div>
  );
}
