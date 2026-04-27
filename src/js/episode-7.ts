const AGE_MAJEUR = 18;

// récupérer et stocker le nombre saisis par l'utilisateur dans "input"
let input = prompt("Quel âge avez-vous ?");

// Si "input" est différent de "null", on entre dans la condition
if(input !== null){

    // convertion de "input" en type "number"
    const age = Number(input)

    if(!isNaN(age)){
        // Si la convertion s'est bien passée, on compare et affiche le message.
        if(age < AGE_MAJEUR){
            alert(`Vous êtes mineur.`)
        }
        else if(age >= AGE_MAJEUR){
            alert(`Vous êtes majeur.`)
        }
    }else{
        // Sinon 
        alert(`" ${input} " n'est pas un age valide.`)
    }

    
}