// On initialise la somme avec "0"
let somme:number = 0;

// Pour chaque tour de la boucle, on ajoute la valeur de "i" a la valeur precedente de "somme".
for(let i = 1; i <= 10; i++){
    somme +=i;
}

// affichage de la somme
console.log(`La somme des 10 premiers nombres entiers à partir de 1 est: ${somme}`)