const etudiants = [
    { nom: "Alice", note: 15 },
    { nom: "Bob", note: 12 },
    { nom: "Charlie", note: 18 }
];

function chargerEtudiants() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            if (etudiants) {
                resolve(etudiants);
            } else {
                reject("Erreur : Impossible de récupérer les étudiants.");
            }
        }, 2000);
    });
}


async function afficherResultats() {
    try {
        console.log("Chargement des données...");

        const listeEtudiants = await chargerEtudiants();

        console.log("Liste des étudiants reçue :", listeEtudiants);
        

        calculerEtAfficherMoyenne(listeEtudiants);

    } catch (erreur) {

        console.error("Une erreur est survenue :", erreur);
    }
}

afficherResultats();