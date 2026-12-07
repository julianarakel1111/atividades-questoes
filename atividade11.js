/* ATIVIDADE!!! Sistema de frete grátis */

let premium1 = "nao";
let premium2 = "sim";
let premium3 = "sim";
let premium4 = "nao";
let premium5 = "nao";

let cobertura1 = "sim";
let cobertura2 = "sim";
let cobertura3 = "nao";
let cobertura4 = "sim";
let cobertura5 = "sim";


let freteGratis1 =  (((250 >= 200) || (premium1 == "sim")) && cobertura1 == "sim");
let freteGratis2 =  (((100 >= 200) || (premium1 == "sim")) && cobertura2 == "sim");
let freteGratis3 =  (((300 >= 200) || (premium1 == "sim")) && cobertura3 == "sim");
let freteGratis4 =  (((250 >= 200) || (premium1 == "sim")) && cobertura4 == "sim");
let freteGratis5 =  (((200 >= 200) || (premium1 == "sim")) && cobertura5 == "sim");

console.log(freteGratis1);
console.log(freteGratis2);
console.log(freteGratis3);
console.log(freteGratis4);
console.log(freteGratis5);