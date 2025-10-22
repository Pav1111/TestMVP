"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { DailyQuote } from "@/components/daily-quote";

export default function Home() {
  return (
    <motion.section 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="text-center min-h-screen apaisant-radial"
    >
      <div className="card p-8 relative overflow-hidden">
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-white/30 rounded-full" />
        <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-white/30 rounded-full" />

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center gap-4"
        >
          <Image 
            src="/logo.png" 
            alt="Logo Serenity" 
            width={180} 
            height={180} 
            className="drop-shadow-lg" 
          />
          <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100">
            Serenity 🌙
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-md">
            Bienvenue sur Serenity, ton espace pour souffler et te retrouver 🌿
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 grid gap-4"
        >
          <Link href="/journal" className="btn-primary text-lg py-4">
            ✍️ Commencer à écrire
          </Link>
          <Link href="/progression" className="btn-glass text-lg py-4">
            📊 Voir mes progrès
          </Link>
          <Link href="/conseils" className="btn-glass text-lg py-4">
            💡 Nos conseils
          </Link>
        </motion.div>

        <DailyQuote />
      </div>
    </motion.section>
  );
}

