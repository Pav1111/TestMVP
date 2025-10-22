# Serenity 🌙 - Application de Santé Mentale

Une application bienveillante pour prendre soin de sa santé mentale, entièrement en français.

## 🚀 Installation

### Prérequis
1. **Installer Node.js** (version 18 ou plus récente)
   - Téléchargez depuis [nodejs.org](https://nodejs.org/)
   - Ou utilisez un gestionnaire de versions comme [nvm](https://github.com/coreybutler/nvm-windows)

### Étapes d'installation
1. Ouvrez un terminal dans le dossier du projet
2. Installez les dépendances :
   ```bash
   npm install
   ```

3. Créez un fichier `.env.local` à la racine avec votre clé OpenAI (optionnel) :
   ```
   OPENAI_API_KEY=votre_cle_openai_ici
   ```

4. Lancez l'application :
   ```bash
   npm run dev
   ```

5. Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur

## ✨ Fonctionnalités

- **Journal intime** : Écrivez librement vos pensées et émotions
- **Analyse IA** : Analyse bienveillante de vos écrits avec suggestions
- **Suivi des progrès** : Graphique d'évolution émotionnelle
- **Interface apaisante** : Design doux avec mode clair/sombre
- **Respiration guidée** : Exercice de relaxation
- **Sauvegarde locale** : Vos données restent privées sur votre appareil

## 🛠️ Technologies utilisées

- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- TypeScript
- Zustand (gestion d'état)
- Framer Motion (animations)
- Chart.js (graphiques)
- OpenAI API (analyse des émotions)

## 📱 Navigation

- **Accueil** : Page d'accueil avec logo et boutons d'accès
- **Journal** : Écriture libre avec sauvegarde automatique
- **IA** : Analyse de la dernière entrée avec suggestions
- **Progrès** : Historique et graphique d'évolution

## 🔒 Confidentialité

Toutes vos données sont stockées localement dans votre navigateur. Aucune donnée n'est envoyée à des serveurs externes (sauf pour l'analyse IA si vous avez configuré une clé OpenAI).

## 🎨 Design

- Palette de couleurs apaisantes (bleus doux, violets pâles)
- Interface responsive et accessible
- Animations douces et transitions fluides
- Mode sombre disponible

---

*Prenez soin de vous avec douceur* ✨






