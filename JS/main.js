class Photo {
    constructor(src, alt = "Cadre photo") {
        this.src = src;
        this.alt = alt;
    }

    afficher(conteneur) {
        const cadre = document.createElement("figure");
        cadre.className = "cadre-photo";

        const image = document.createElement("img");
        image.src = this.src;
        image.alt = this.alt;

        cadre.append(image);
        conteneur.append(cadre);
    }
}
