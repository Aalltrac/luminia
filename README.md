# Règlement ✧༺ Luminia ༻∞

Page web du règlement officiel du serveur Discord **✧༺ Luminia ༻∞**, au design cosy rose pastel kawaii.

Site **100% statique** (React + Vite + Tailwind), sans backend : parfait pour un hébergement gratuit sur Vercel.

## 🚀 Déployer sur Vercel (méthode simple)

1. Crée un nouveau dépôt sur **GitHub** (par ex. `luminia-reglement`).
2. Mets **tout le contenu de ce dossier** à la racine du dépôt, puis pousse-le :
   ```bash
   git init
   git add .
   git commit -m "Règlement Luminia"
   git branch -M main
   git remote add origin https://github.com/TON-PSEUDO/luminia-reglement.git
   git push -u origin main
   ```
3. Va sur [vercel.com](https://vercel.com) → **Add New… → Project** → importe ton dépôt GitHub.
4. Vercel détecte automatiquement **Vite**. Laisse les réglages par défaut :
   - Framework Preset : `Vite`
   - Build Command : `npm run build`
   - Output Directory : `dist`
5. Clique sur **Deploy**. C'est en ligne ! 🎀

## 🧪 Tester en local (optionnel)

```bash
npm install
npm run dev      # ouvre http://localhost:5173
npm run build    # génère le dossier dist/
npm run preview  # prévisualise le build
```

## 📁 Structure

```
.
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── reglement.js     ← tout le texte du règlement (modifiable ici)
    └── pages/
        └── Reglement.jsx    ← la page (bannière, recherche, sommaire)
```

## ✏️ Modifier le règlement

Tout le texte se trouve dans `src/data/reglement.js`. Modifie/ajoute des sections,
puis recommit/push : Vercel redéploie automatiquement à chaque push.

La bannière kawaii est définie par la variable `heroImage` en bas de ce même fichier.
