const etudiants = [
  { nom: "Jacques", moyenne: 12 },
  { nom: "Jean", moyenne: 8 },
  { nom: "Sarah", moyenne: 15 },
  { nom: "Paul", moyenne: 9 }
];

console.log("Tableau original :");
console.log(etudiants);
const admis = etudiants.filter(e => e.moyenne >= 10);

console.log("\nÉtudiants admis (moyenne ≥ 10) :");
console.log(admis);

const noms = etudiants.map(e => e.nom);

console.log("\nListe des noms :");
console.log(noms);


const nouvellesMoyennes = etudiants.map(e => ({
  nom: e.nom,
  moyenne: e.moyenne + 1
}));

console.log("\nNouvelles moyennes (+1) :");
console.log(nouvellesMoyennes);