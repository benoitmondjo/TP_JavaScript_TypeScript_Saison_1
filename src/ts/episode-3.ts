// récupérer et stocker le premiér nombre dans "input_1"
let input_1 = prompt("Saisir premiér nombre")

// récupérer et stocker le deuxième nombre dans "input_2"
let input_2 = prompt("Saisir deuxième nombre")

// si "input_1" et "input_2" sont différent de "null", on entre dans la condition.
if(input_1 !== null && input_2 !== null){

    // convertion de "input_1" et "input_2" en type "number"
    let number1 = Number(input_1) 
    let number2 = Number(input_2);

    // si la convertion en type "number" s'est bien passé, on fait la somme et affiche le résultat.
    if( !isNaN(number1) && !isNaN(number2)){
        const sum: number = number1 + number2;
        alert(`La somme de ${number1} et ${number2} est: ${sum}`)
    }
}
else{
    alert("Vous n'avez saisis aucun nombres")
}