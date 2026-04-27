// On assigne la saisis de l'utilisateur dans la varaible "nombre"
let nombre = prompt("Saisir le nombre.")

// si "nombre" est de type différent de "null", on entre dans la condition
if(nombre){
    // on essaie de convertir "nombre" en type "number" 
    let IsValideNombre = Number(nombre);

    // si "nombre" n'est pas un type "number" ou si "nombre" est negatif , on entre dans cette condition
    if(isNaN(IsValideNombre) || IsValideNombre < 0){
        alert(`Entrer un nombre valide (supperieur ou égale à 0).`)
    }


    // si "nombre" est de type "number" on entre ici
    else {
        for(let i=1; i <= 10; i++){
            console.log(`${IsValideNombre} x ${i} = ${IsValideNombre*i}`)
        }
    }
}