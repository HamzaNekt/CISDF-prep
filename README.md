# CIS-DF · Préparation (CMDB & CSDM)

App de révision de 296 questions, planning sur 3 jours (matin / midi / après-midi + passage complet le soir).

## Déployer sur Vercel
1. Pousser ce dossier sur un dépôt GitHub (privé conseillé), puis « Add New → Project » sur Vercel et l'importer. Vercel détecte Vite tout seul.
   Ou en ligne de commande : `npm i -g vercel && vercel` dans ce dossier.
2. Conseillé : activer *Deployment Protection* (Settings → Deployment Protection) pour que le site ne soit pas public.

## En local
```
npm install
npm run dev
```

## Contenu
- `src/data/questions.json` : questions et options reprises mot pour mot du PDF, réponse retenue selon la règle rouge > noir > imprimée.
- `public/img/` : images extraites du PDF (Drag & Drop, tableaux).
- `RAPPORT-CONTROLE.md` : détail de la vérification, question par question.
