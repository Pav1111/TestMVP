import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export const runtime = "nodejs"; // garantit l'exécution Node pour l'SDK OpenAI

// Normalisation des labels d'émotions (synonymes -> set autorisé)
const EMOTION_SET = [
  "joie",
  "tristesse",
  "colère",
  "peur",
  "stress",
  "apaisement",
  "solitude",
  "fatigue",
  "sérénité",
  "espoir",
  "confusion",
  "inconnu",
];
type AllowedLabel = (typeof EMOTION_SET)[number];

function normalizeLabel(label: string): AllowedLabel {
  const l = String(label || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
  if (/(anxi|angoiss|stress|panique|tendu|nerveux)/.test(l)) return "stress";
  if (/(triste|chagrin|deprime|depres)/.test(l)) return "tristesse";
  if (/(colere|fache|enerve|rage)/.test(l)) return "colère";
  if (/(peur|inqui|terrif)/.test(l)) return "peur";
  if (/(seul|isole|abandon|delaisse|solit)/.test(l)) return "solitude";
  if (/(fatigu|epuis|lasse)/.test(l)) return "fatigue";
  if (/(calme|apaise|zen|paisible)/.test(l)) return "apaisement";
  if (/(seren)/.test(l)) return "sérénité";
  if (/(joie|heureux|content|gai|sourire)/.test(l)) return "joie";
  if (/(espoir|optimiste|confiance|mieux)/.test(l)) return "espoir";
  if (/(confus|perdu|perplexe|desorient)/.test(l)) return "confusion";
  return "confusion";
}

function heuristicAnalyse(texte: string) {
  const t = texte.toLowerCase();
  let score = 0;
  const add = (w: string, s: number) => {
    const count = t.split(w).length - 1;
    score += count * s;
  };
  add("stress", -0.3);
  add("anxi", -0.4);
  add("peur", -0.4);
  add("triste", -0.5);
  add("col[eè]re", -0.4);
  add("fatigue", -0.3);
  add("seul", -0.3);
  add("calme", 0.3);
  add("mieux", 0.3);
  add("merci", 0.2);
  score = Math.max(-1, Math.min(1, score));

  const emotions: { label: string; emoji: string }[] = [];
  if (/triste|chagrin|larme|pleur|d[ée]prim|d[ée]press/.test(t)) emotions.push({ label: "tristesse", emoji: "😔" });
  if (/anxi|angoiss|stress|tendu|nerveux|panique/.test(t)) emotions.push({ label: "stress", emoji: "😥" });
  if (/col[eè]re|f[âa]ch|énerv|rage/.test(t)) emotions.push({ label: "colère", emoji: "😡" });
  if (/peur|inqui|panique|terrif/.test(t)) emotions.push({ label: "peur", emoji: "😨" });
  if (/seul|isol[ée]|abandon|délaiss/.test(t)) emotions.push({ label: "solitude", emoji: "🫥" });
  if (/calme|apais|s[eé]r[eé]n|zen|paisible/.test(t)) emotions.push({ label: "apaisement", emoji: "😌" });
  if (/fatigu|épuis|las/.test(t)) emotions.push({ label: "fatigue", emoji: "😴" });
  if (/joie|heureux|content|gai|sourire/.test(t)) emotions.push({ label: "joie", emoji: "😊" });
  if (/espoir|optimiste|confiance|mieux/.test(t)) emotions.push({ label: "espoir", emoji: "🌟" });
  if (/confus|perdu|perplexe|désorient/.test(t)) emotions.push({ label: "confusion", emoji: "🤔" });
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
  if (emotions.some(e => e.label === "stress" || e.label === "anxiété")) {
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

  return { emotions, analyse, suggestions, score };
}

export async function POST(req: NextRequest) {
  try {
    const { texte, contexte } = await req.json();
    if (typeof texte !== "string" || !texte.trim()) {
      return NextResponse.json({ error: "Texte manquant" }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      // Fallback serveur sans OpenAI
      return NextResponse.json(heuristicAnalyse(texte));
    }

    const client = new OpenAI({ apiKey });
    const sys =
      "Tu es un psychologue bienveillant. Retourne UNIQUEMENT du JSON valide: " +
      '{"emotions":[{"label":"(parmi: joie, tristesse, colère, peur, stress, apaisement, solitude, fatigue, sérénité, espoir, confusion)","emoji":"😊"}],' +
      '"analyse":"1-2 phrases bienveillantes, concrètes, liées au texte",' +
      '"suggestions":["3 actions concrètes et spécifiques au texte"],' +
      '"score": nombre de -1 à 1}' +
      ". Si des synonymes apparaissent (ex: anxiété → stress, apaisé → apaisement), mappe-les au set autorisé. Max 3 émotions.";

    const examples: Array<{ texte: string; emotions?: string[] }> = Array.isArray(contexte)
      ? contexte.slice(0, 5)
      : [];

    const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
      { role: "system", content: sys },
    ];

    for (const ex of examples) {
      const lbls = Array.isArray(ex?.emotions) ? ex.emotions.slice(0, 3).join(", ") : "inconnu";
      messages.push({
        role: "user",
        content: `Texte:\n${ex?.texte ?? ""}\n\nAttendu (labels aidants): ${lbls}\nRetourne UNIQUEMENT du JSON.`,
      });
      messages.push({
        role: "assistant",
        content: JSON.stringify({
          emotions: (Array.isArray(ex?.emotions) ? ex.emotions.slice(0, 3) : ["confusion"]).map((l) => ({
            label: normalizeLabel(String(l)),
            emoji: "🫶",
          })),
          analyse: "Exemple: réponse brève et empathique.",
          suggestions: ["Exemple 1", "Exemple 2", "Exemple 3"],
          score: 0,
        }),
      });
    }

    messages.push({ role: "user", content: `Texte:\n${texte}\n\nRetourne UNIQUEMENT du JSON.` });

    const chat = await client.chat.completions.create({
      model: "gpt-4o-mini", // modèle léger et rapide
      temperature: 0.3,
      messages,
      response_format: { type: "json_object" },
    });

    const content = chat.choices[0]?.message?.content || "{}";
    try {
      const parsed: any = JSON.parse(content);
      // Post-traitement de normalisation et limitation à 3 émotions
      parsed.emotions = Array.isArray(parsed.emotions)
        ? parsed.emotions.slice(0, 3).map((e: any) => ({
            label: normalizeLabel(String(e?.label ?? "")),
            emoji: e?.emoji || "🫶",
          }))
        : [{ label: "confusion", emoji: "🫶" }];
      return NextResponse.json(parsed);
    } catch {
      // Si le JSON est invalide, fallback heuristique
      return NextResponse.json(heuristicAnalyse(texte));
    }
  } catch (e) {
    // En cas de panne, on répond avec l'heuristique pour ne pas casser l'UI
    try {
      const { texte } = await req.json();
      return NextResponse.json(heuristicAnalyse(texte));
    } catch {
      return NextResponse.json({ emotions: [{ label: "inconnu", emoji: "🫶" }], analyse: "Analyse indisponible.", suggestions: ["Respiration douce", "Boire de l'eau", "Étirements légers"], score: 0 });
    }
  }
}







