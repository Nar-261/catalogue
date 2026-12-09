# Catalogue de l'atelier Fanantenana

Site vitrine présentant les meubles en bois de l'atelier.

## Photos des collections

Placez les images dans `lit/assets`, `armoire/assets` ou `chaise/assets`, puis
exécutez `node scripts/generer-photos.js` depuis la racine du projet. Les formats
pris en charge sont JPG, PNG, WebP, GIF et AVIF. Le script met à jour
`JS/photos-assets.js`, utilisé par les pages des collections.

## Ajouter un onglet (catégorie)

1. Créez un dossier, par exemple `table/`, avec `table/assets/`.
2. Copiez une page existante, par exemple `lit/index.html`, dans `table/index.html`.
   Adaptez son titre, son titre de section et la catégorie utilisée
   (`window.photosParCategorie.table`).
3. Ajoutez `table` dans la liste `categories` de `scripts/generer-photos.js`.
4. Ajoutez un lien vers `table/index.html` dans la navigation de `index.html` et
   des pages `lit`, `armoire` et `chaise`. Ajoutez aussi une carte de collection
   sur la page d’accueil si elle doit y apparaître.
5. Placez les photos dans `table/assets/`, puis lancez
   `node scripts/generer-photos.js`.

Le bouton « Imprimer » présent sur chaque page ouvre la boîte de dialogue
d’impression du navigateur. Les commandes de navigation et le bouton lui-même
sont masqués sur la version imprimée.