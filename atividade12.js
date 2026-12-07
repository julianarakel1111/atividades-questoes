/* ATIVIDADE!!! Controle de permissões de acesso */

let perfil1 = "editor";
let autenticado1 = true;
let bloqueado1 = false;

let perfil2 = "administrador";
let autenticado2 = true;
let bloqueado2 = true;

let perfil3 = "visitante";
let autenticado3 = false;
let bloqueado3 = false;

let podeVisualizar1 = autenticado1 && bloqueado1;
let podeEditar1 = autenticado1 && bloqueado1 && (perfil1 === "administrador" || perfil1 === "editor");
let podeExcluir1 = autenticado1 && bloqueado1 && perfil === "administrador";

let podeVisualizar2 = autenticado2 && bloqueado2;
let podeEditar2 = autenticado2 && bloqueado2 && (perfil2 === "administrador" || perfil2 === "editor");
let podeExcluir2 = autenticado2 && bloqueado2 && perfil2 === "administrador";

let podeVisualizar3 = autenticado3 && bloqueado3;
let podeEditar3 = autenticado3 && bloqueado3 && (perfil3 === "administrador" || perfil3 === "editor");
let podeExcluir3 = autenticado3 && bloqueado3 && perfil3 === "visitante";

console.log(podeVisualizar1);
console.log(podeEditar1);
console.log(podeExcluir1);

console.log(podeVisualizar2);
console.log(podeEditar2);
console.log(podeExcluir2);

console.log(podeVisualizar3);
console.log(podeEditar3);
console.log(podeExcluir3);