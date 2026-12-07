/* ATIVIDADE!!!  Sistema de validação de cupom */

let cupom = "FULLSTACK20";
let desconto =  200;
let valorminimo = 150;
let cupomativo = true;
let utilizou = false;

let podeusar = (cupom === "FULLSTACK20") && (valorminimo >= 150) && cupomativo && utilizou;

let valordesconto = valorminimo * 0.20;
let valorfinal = valorminimo - valordesconto;

console.log(valordesconto);
console.log(valorfinal);
console.log(podeusar);

