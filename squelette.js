// ================= SÉLECTION DES ÉLÉMENTS =================

// Conteneur qui recevra les éléments dynamiques
const container = document.getElementById("container");

// Template HTML
const template = document.getElementById("item-template");

// ================= DONNÉES (exemple) =================
const data = [
    { title: "Élément 1", description: "Description de l’élément 1" },
    { title: "Élément 2", description: "Description de l’élément 2" },
    { title: "Élément 3", description: "Description de l’élément 3" }
];

// ================= FONCTION D'AFFICHAGE =================
function afficherElements() {

    data.forEach(element => {

        // Clone le template
        const clone = template.content.cloneNode(true);

        // Sélectionne les éléments internes
        const title = clone.querySelector(".item-title");
        const description = clone.querySelector(".item-description");

        // Remplit le contenu
        title.textContent = element.title;
        description.textContent = element.description;

        // Ajoute l'élément au DOM
        container.appendChild(clone);
    });
}

// ================= APPEL =================
afficherElements();
