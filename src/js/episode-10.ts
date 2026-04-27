// On assigne la saisis de l'utilisateur dans la varaible "montant"
let montant = prompt("Entrez le montant a payer");

// si "montant" est différent du type "null", on entre dans la condition
if(montant){
    // on essaie de convertir montant en type "number" 
    let isValideMontant = Number(montant);

    // si la convertion de "montant" a échoué ou si le "montant" est negatif, on entre dans cette condition
    if(isNaN(isValideMontant) || isValideMontant < 0){
        alert(`${montant} n'est pas un montant valide.`)
    }

    // si "montant" est valide on entre ici
    else {
        let total = isValideMontant;

        // on verifie si on peut appliqué la remise de 10%
        if(isValideMontant > 40000){
            // on apllique la remise de 10%
            total = isValideMontant - ( isValideMontant * 10) / 100
        }
        // affiche le montant a payer
        alert(`Total a payer: ${total}`)
    }
}