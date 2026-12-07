/* ATIVIDADE!!! SISTEMA DE DESCONTOS*/

let preco = 350;
let desconto = 0.15;
let parcelas = 3;

let valor = preco * desconto;
let precoFinal = preco - desconto;
let valorParcela = precoFinal / parcelas;

console.log("o preço original é: " + preco);
console.log("o valor do desconto é: " + valor);
console.log("O preço final é: " + precoFinal);
console.log("O valor de cada parcela é: " + valorParcela);