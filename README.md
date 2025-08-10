# TeeShirt Co. — Boutique e‑commerce (HTML/CSS/JS + Stripe)

Un mini-site e‑commerce pour vendre des t‑shirts, avec panier et paiement via Stripe Checkout (facultatif, via fonction serverless).

## Structure
- `index.html` — Catalogue produits + ajout au panier
- `cart.html` — Panier + bouton "Payer maintenant"
- `styles.css` — Design moderne
- `js/data.js` — Catalogue produits (prix, tailles, images, Stripe Price IDs)
- `js/app.js` — Logique catalogue & ajout au panier (localStorage)
- `js/cart.js` — Logique panier & checkout (appel serveur)
- `assets/` — Images (placeholders)
- `server/netlify/create-checkout-session.js` — Fonction Netlify pour créer une session Stripe
- `server/vercel/api/create-checkout-session.js` — Fonction Vercel équivalente
- `netlify.toml` / `vercel.json` — Config de déploiement

## 1) Test local (sans paiement)
Ouvrez `index.html` dans votre navigateur (double‑clic). Ajoutez des produits au panier, consultez `cart.html`.
> Le bouton **Payer maintenant** affichera un message si Stripe n’est pas configuré.

## 2) Activer le vrai paiement (Stripe Checkout)
Pré‑requis :
- Un compte Stripe (mode test suffit)
- Créez vos **Produits** et **Prices** dans Stripe, récupérez les `price_xxx` (Price IDs)
- Remplacez `stripePriceId` dans `js/data.js` pour chaque produit.

### Option A — Déploiement Netlify (le plus simple)
1. **Importez** ce dossier dans un dépôt Git (GitHub, GitLab, etc.).
2. Sur **Netlify**, créez un site à partir du dépôt.
3. Dans **Site configuration → Environment variables**, ajoutez :
   - `STRIPE_SECRET_KEY` = votre clé secrète (ex: `sk_test_...`)
   - (Optionnel) `SUCCESS_URL` = URL de succès (ex: `https://votre-site.netlify.app`)
   - (Optionnel) `CANCEL_URL` = URL d'annulation (ex: même domaine)
4. Netlify détectera `netlify.toml` et servira la fonction `/.netlify/functions/create-checkout-session`.
5. Dans `js/cart.js`, assurez‑vous que l'endpoint est bien :
   ```js
   const endpoint = "/.netlify/functions/create-checkout-session";
   ```
6. Publiez. Ajoutez au panier → **Payer maintenant** vous redirige vers Stripe.

### Option B — Déploiement Vercel
1. Déployez ce dossier sur **Vercel**.
2. Dans **Settings → Environment Variables**, ajoutez `STRIPE_SECRET_KEY`, `SUCCESS_URL`, `CANCEL_URL`.
3. Vercel utilisera `vercel.json` pour router `/api/create-checkout-session`.
4. Dans `js/cart.js`, utilisez :
   ```js
   const endpoint = "/api/create-checkout-session";
   ```

## 3) Passage en production
- Passez vos produits Stripe en mode live et remplacez la clé `STRIPE_SECRET_KEY` par la clé live.
- Mettez à jour vos Price IDs (`price_xxx`) live dans `js/data.js`.
- Ajoutez une page CGV / Mentions légales si vous vendez réellement.

## 4) Personnalisation rapide
- Styles : modifiez `styles.css` (couleurs, polices).
- Produits : `js/data.js` (nom, description, prix, images).
- Logos : remplacez le texte **TeeShirt Co.** par votre marque et placez votre logo dans `assets/`.

## 5) Sécurité & bonnes pratiques
- Les prix affichés viennent du front — le **montant à payer** est déterminé côté Stripe (source de vérité) via vos Price IDs : sûr.
- Ne mettez **jamais** de clé Stripe secrète dans le front. Gardez‑la en variable d'environnement du serveur (Netlify/Vercel).
- Pour les stocks, confirmations de commandes, etc., ajoutez des webhooks Stripe côté serveur.

Bonnes ventes !
