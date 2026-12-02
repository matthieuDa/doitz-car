# Doitz.fr

Courtage automobile pour les acheteurs en France et au Luxembourg, en français et en anglais. La version publique est générée en HTML statique avec Node.js 22, sans dépendance d’exécution externe.

## Construire et vérifier

```sh
npm run build
node site/check.mjs
npm run preview
```

L’aperçu local écoute sur `http://127.0.0.1:4173`. Netlify exécute `npm run build` et sert `dist`. Les contenus bilingues et les redirections des anciennes pages sont dans `site/`. Les sources de l’ancienne version sont conservées pour la migration des articles.

## Réception d’une demande

Sur Netlify avec la détection des formulaires active, le formulaire `doitz-lead` reçoit l’intention, le budget livré, le marché, l’échéance, le moyen de réponse et les paramètres de campagne. En cas de réception incertaine, le visiteur garde ses réponses et peut transmettre son récapitulatif par e-mail ou WhatsApp. Le mode local prépare un message dans la messagerie du visiteur. Les notifications aux destinataires se règlent dans l’administration Netlify du site. Vérifier la réception puis la notification au lancement et après tout changement de destinataire.
