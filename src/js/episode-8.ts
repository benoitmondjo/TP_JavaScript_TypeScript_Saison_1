// récupérer et stocker le nom
let name = prompt("Veillez saisir votre nom.")

// récupérer et stocker le sexe
let sexe = prompt("Veillez saisir votre sexe (M/F ou masculin/féminin).")

// Si "name" et "sexe" sont différent de "null", on entre dans la condition
if(name && sexe){
    // Transformer en minuscule le nom et le sexe
    name = name.toLocaleLowerCase();
    sexe = sexe.toLowerCase();

    // Vérification du sexe et afficher le message.
    if(sexe === "f" || sexe === "féminin" || sexe === "feminin"){
        alert(`Bonjour madame ${name}`)
    }
    else if(sexe === 'm' || sexe === "masculin"){
        alert(`Bonjour monsieur ${name.toUpperCase()}`)
    }
    else{
        alert(`Bonjour ${name.toUpperCase()}`)
    }
}