/* ATIVIDADE!!! Sistema de autenticação */

const emailCadastrado = "admin@sistema.com";
const senhaCadastrada = "123456";

let emailInformado = "admin@sistema.com";
let senhaInformada = "123456";
let statusdaconta = true;

let acessoautorizado =
emailInformado === emailCadastrado &&
senhaInformada === senhaCadastrada &&
statusdaconta === true;

console.log("Acesso autorizado? " + acessoautorizado);
