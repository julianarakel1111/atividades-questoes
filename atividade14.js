/* ATIVIDADE!!!  Sistema financeiro de aprovação de crédito */

let idade = 28;
let rendaMensal = 3500;
let valorEmprestimo = 12000;
let quantidadeParcelas = 24;
let temRestricoes = false; 
let empregoFormal = true;
let rendaComprovada = true;

let valorParcela = valorEmprestimo / quantidadeParcelas;
let valorMaximoParcela = rendaMensal * 0.30;
let percentualComprometimento = (valorParcela / rendaMensal) * 100;


let podeAprovar = (idade >= 18 && idade <= 65) && (rendaMensal >= 2000) && (valorParcela <= valorMaximoParcela) &&
temRestricoes && (empregoFormal || rendaComprovada);

console.log(valorParcela);
console.log(valorMaximoParcela);
console.log(percentualComprometimento);
console.log(podeAprovar);




