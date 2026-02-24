
const etudiants = [
    { id: 1, nom: "Rakoto", filiere: "GL", moyenne: 12 },
    { id: 2, nom: "Rabe", filiere: "IG", moyenne: 9 },
    { id: 3, nom: "Rasoan", filiere: "GL", moyenne: 15 },
    { id: 4, nom: "Ramila", filiere: "SI", moyenne: 11 }
];


// Afficher le nom de tous les étudiants

console.log("=== Noms de tous les étudiants ===");
etudiants.forEach(etudiant => {
    console.log(etudiant.nom);
});

console.log("\n=== Destructuration nom et moyenne ===");

etudiants.forEach(({ nom, moyenne }) => {
    console.log(`${nom}: ${moyenne}/20`);
});

console.log("\n=== Destructuration avec variable ===");
const [premier, deuxieme] = etudiants;
const { nom: nomPremier, moyenne: moyennePremier } = premier;
console.log(`Premier étudiant - ${nomPremier}: ${moyennePremier}/20`);
