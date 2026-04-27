// Déclaration et assignation des variables
let a:number = 10;
let b:number = 30;

// avant permutation, a = 10 et b = 30
console.log(`Avant la permutation a = ${a} et b = ${b}`)

//permutation
let c = a;
a=b;
b=c;
// après permutation
console.log(`Après la permutation a = ${a} et b = ${b}`)
 