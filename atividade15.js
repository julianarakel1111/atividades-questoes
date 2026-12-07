/* ATIVIDADE!!! Desafio final: sistema de checkout de um e-commerce */

let precoUnitario = 120;
let quantidadeSolicitada = 3;
let quantidadeEstoque = 10;
let percentualDesconto = 10;
let valorFrete = 25;
let saldoDisponivel = 400;
let clienteAutenticado = true;
let contaBloqueada = false;
let clientePremium = false;
let enderecoValido = true;
let pagamentoAutorizado = true;

let subtotal = precoUnitario * quantidadeSolicitada;
let valorDesconto = subtotal * (percentualDesconto / 100);
let subtotalComDesconto = subtotal - valorDesconto;
let totalSemFrete = subtotalComDesconto;
let totalComFrete = subtotalComDesconto + valorFrete;

let temFreteGratis = (subtotalComDesconto >= 300) || clientePremium;

let freteAPagar = valorFrete * Number(!temFreteGratis);
let valorFinal = subtotalComDesconto + freteAPagar;

let podeFinalizar = clienteAutenticado &&!contaBloqueada && (quantidadeSolicitada > 0) && (quantidadeSolicitada <= quantidadeEstoque) &&
 enderecoValido && pagamentoAutorizado && (saldoDisponivel >= valorFinal);

console.log(subtotal);
console.log(valorDesconto);
console.log(subtotalComDesconto);
console.log(totalSemFrete);
console.log(totalComFrete);
console.log(temFreteGratis);
console.log(valorFinal);
console.log(podeFinalizar);