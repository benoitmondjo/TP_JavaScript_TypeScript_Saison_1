// récupérer et stocker la note
let note = prompt(`Veuillez saisir votre moyenne.`)

// Si la note saisis est différente du type "null", on entre dans la condition
if(note){
    // convertion en type "number"
    let moyenne = Number(note)

    // Si la convertion a echoué, on affiche cette erreur
    if(isNaN(moyenne) || moyenne < 0 || moyenne > 20){
        alert(`${note} n'est pas une note valide.`)
    }
    
    // sinon
    else{
        let mention = ""
        if(moyenne < 10){
            mention= "Inssufissant."
        }
        else if(moyenne < 12){
            mention = "Passable."
        }
        else if(moyenne < 14){
            mention="Assez bien"
        }
        else if(moyenne < 16){
            mention="Bien."
        }
        else if(moyenne <18){
            mention="Très bien."
        }
        else{
            mention="Excellent."
        }
        alert(mention)
    }
   
}