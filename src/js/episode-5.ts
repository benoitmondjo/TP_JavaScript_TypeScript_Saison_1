// récupérer et stocker le nombre saisis par l'utilisateur dans "input"
let input = prompt("Saisir un nombre");

// Si "input" est différent de "null", on entre dans la condition
if(input !== null){

    // convertion de "input" en type "number"
    let nombre = Number(input)

    if(!isNaN(nombre)){
        // Si la convertion s'est bien passée, on affiche le double
        alert(`Le double de ${nombre} est : ${2*nombre}`)
    }else{
        // Sinon 
        alert(`" ${input} " n'est pas un nombre valide.`)
    }
}