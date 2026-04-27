// initialisation des nombres
const nombre_1 = 10;
const nombre_2 = 500;

// calcule du produit des des deux nombres
const resultat = nombre_1 * nombre_2;

let compteur=false;

// Tant que l'utilisateur n'aurra pas trouvé la bonne réponse, on restera dans la boucle while
while(!compteur){

    
    // récupérer et stocker la réponse de l'utilisateur
    let reponse = prompt(`Combien font ${nombre_1} x ${nombre_2} ?`)

    // Si "reponse" est différent du type "null", on entre dans la condition
    if(reponse){

        // on essaie de convertir "reponse" en type "number" 
        let IsValideReponse = Number(reponse);
        
        // si "reponse" n'est pas un type "number" ou si "reponse" est negatif , on affiche ce méssage
        if(isNaN(IsValideReponse) || IsValideReponse < 0){
            alert("Enrer une reponse valide")
        }
        // Sinon, on entre ici.
        else{
            // on compare la reponse de l'utilisateur à lq bonne réponse, et on affiche le résultat.
            if(IsValideReponse === resultat){
                alert(`Félicitation! ${IsValideReponse} est la bonne réponse !`)
                compteur=true;
            }
            else{
                alert(`Vous avez échoué ! ${IsValideReponse} n'est pas la bonne réponse.`)
            }
        }
    }
}