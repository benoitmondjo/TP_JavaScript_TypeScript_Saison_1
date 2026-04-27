// récupérer et stocker le premier nombre saisis par l'utilisateur.
let input_1 = prompt("Saisir premier nombre.")

// récupérer et stocker le deuxieme nombre
let input_2 = prompt("Saisir deuxieme nombre.")

// récupérer et stocker le troisieme nombre
let input_3 = prompt("Saisir troisieme nombre.")

// Si les trois saisis sont différent de "null", on entre dans la condition
if(input_1 !== null && input_2 !== null && input_3 !== null){

    // convertion des saisis en type "number"
    const nombre_1 = Number(input_1);
    const nombre_2 = Number(input_2);
    const nombre_3 = Number(input_3);

    if(!isNaN(nombre_1) && !isNaN(nombre_2) && !isNaN(nombre_3)){
        // Si la convertion s'est bien passée, on calcule et affiche la moyenne des trois notes.
        const moyenne  = (nombre_1 + nombre_2 + nombre_3) / 3;
        alert(`La moyenne de ${nombre_1}, ${nombre_2} et ${nombre_3} est: ${moyenne}`)
    }
    else{
        // Sinon 
        alert(`Veuillez saisir des nombres valides.`)
    }

   
}