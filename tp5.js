function calculerEtAfficherMoyenne(liste) {
    if (liste.length === 0) return 0;

    const sommeNotes = liste.reduce((acc, etudiant) => {
        return acc + etudiant.note;
    }, 0);


    const moyenne = sommeNotes / liste.length;

    console.log(`Moyenne générale de la classe : ${moyenne.toFixed(2)}/20`);
}