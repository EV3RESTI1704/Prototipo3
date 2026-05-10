/* =========================
   CADASTRO
========================= */

function cadastrar() {

let tipo =
document.getElementById("tipoCadastro").value;

let nome =
document.getElementById("nomeCadastro").value;

let email =
document.getElementById("emailCadastro").value;

let senha =
document.getElementById("senhaCadastro").value;


/* validação */

if (!nome || !email || !senha) {

alert("Preencha todos os campos");

return;

}


/* pega usuários */

let usuarios =
JSON.parse(localStorage.getItem("usuarios"))
|| [];


/* verifica email */

let existe = usuarios.find(u => u.email === email);

if (existe) {

alert("E-mail já cadastrado");

return;

}


/* adiciona usuário */

usuarios.push({

tipo,
nome,
email,
senha

});


/* salva */

localStorage.setItem(
"usuarios",
JSON.stringify(usuarios)
);


alert("Cadastro realizado com sucesso!");


/* redireciona */

window.location.href = "login.html";

}



/* =========================
   LOGIN
========================= */

function login() {

let tipo =
document.getElementById("tipo").value;

let email =
document.getElementById("email").value;

let senha =
document.getElementById("senha").value;


/* pega usuários */

let usuarios =
JSON.parse(localStorage.getItem("usuarios"))
|| [];


/* procura usuário */

let usuario = usuarios.find(u =>

u.email === email &&
u.senha === senha &&
u.tipo === tipo

);


/* se não achar */

if (!usuario) {

alert("Usuário não encontrado");

return;

}


/* salva sessão */

localStorage.setItem(
"usuarioLogado",
JSON.stringify(usuario)
);


/* redireciona */

if (tipo === "aluno") {

window.location.href = "aluno.html";

} else {

window.location.href = "professor.html";

}

}