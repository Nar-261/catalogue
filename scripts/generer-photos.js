const fs = require("node:fs/promises");
const path = require("node:path");

const racine = path.resolve(__dirname, "..");
const categories = ["lit", "armoire", "chaise"];
const extensionsImages = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"]);

async function listerPhotos(categorie) {
    const dossier = path.join(racine, categorie, "assets");
    const fichiers = await fs.readdir(dossier, { withFileTypes: true });

    return fichiers
        .filter((fichier) => fichier.isFile())
        .map((fichier) => fichier.name)
        .filter((nom) => extensionsImages.has(path.extname(nom).toLowerCase()))
        .sort((a, b) => a.localeCompare(b, "fr"))
        .map((nom) => ({
            src: nom,
            alt: path.basename(nom, path.extname(nom)).replace(/[-_]+/g, " "),
        }));
}

async function genererCatalogue() {
    const photos = Object.fromEntries(
        await Promise.all(categories.map(async (categorie) => [
            categorie,
            await listerPhotos(categorie),
        ]))
    );
    const contenu = `window.photosParCategorie = ${JSON.stringify(photos, null, 4)};\n`;

    await fs.writeFile(path.join(racine, "JS", "photos-assets.js"), contenu);
    console.log("Catalogue de photos généré dans JS/photos-assets.js");
}

genererCatalogue().catch((erreur) => {
    console.error("Impossible de générer le catalogue de photos :", erreur.message);
    process.exitCode = 1;
});
