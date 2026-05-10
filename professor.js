/* armazenamentos simples (simulando banco) */

let avisos =
JSON.parse(localStorage.getItem("avisos"))
|| [];

let atividades =
JSON.parse(localStorage.getItem("atividades"))
|| [];

let conteudos = [];


/* AVISOS */
function sair() {

localStorage.removeItem("tipoUsuario");

window.location.href = "index.html";

}

function abrirAvisos() {

document.getElementById("titulo")
.innerText = "Avisos 📢";

document.getElementById("conteudo")
.innerHTML = `

<div class="card">

<input id="novoAviso"
placeholder="Digite um aviso..."
>

<button onclick="adicionarAviso()">
Adicionar Aviso
</button>

</div>

<div id="listaAvisos"></div>

`;

renderAvisos();

}



function adicionarAviso() {

let texto =
document.getElementById("novoAviso").value;

if (!texto) return;

avisos.push(texto);

/* salva no navegador */

localStorage.setItem(
"avisos",
JSON.stringify(avisos)
);

renderAvisos();

document.getElementById("novoAviso").value = "";

}


function renderAvisos() {

let html = "";

avisos.forEach(a => {
html += `<div class="card">📢 ${a}</div>`;
});

document.getElementById("listaAvisos").innerHTML = html;

}


/* ATIVIDADES */

function abrirAtividades() {

document.getElementById("titulo")
.innerText = "Atividades 📝";

document.getElementById("conteudo")
.innerHTML = `

<div class="card">

<input id="novaAtividade"
placeholder="Nome da atividade..."
>

<button onclick="adicionarAtividade()">
Criar Atividade
</button>

</div>

<div id="listaAtividades"></div>

`;

renderAtividades();

}

function adicionarAtividade() {

let texto =
document.getElementById("novaAtividade").value;

if (!texto) return;

atividades.push(texto);

/* salva */

localStorage.setItem(
"atividades",
JSON.stringify(atividades)
);

renderAtividades();

document.getElementById("novaAtividade").value = "";

}

function renderAtividades() {

let html = "";

atividades.forEach(a => {
html += `<div class="card">📝 ${a}</div>`;
});

document.getElementById("listaAtividades").innerHTML = html;

}


/* CONTEÚDOS */

function abrirConteudos() {

document.getElementById("titulo")
.innerText = "Conteúdos 📚";

document.getElementById("conteudo")
.innerHTML = `

<div class="card">

<input
id="tituloConteudo"
placeholder="Título da aula"
>

<textarea
id="descricaoConteudo"
placeholder="Descrição da aula"
></textarea>

<button onclick="adicionarConteudo()">
Adicionar Conteúdo
</button>

</div>

<div id="listaConteudos"></div>

`;

renderConteudos();

}

function adicionarConteudo() {

let titulo = document.getElementById("tituloConteudo").value;
let desc = document.getElementById("descricaoConteudo").value;

if (!titulo || !desc) return;

conteudos.push({ titulo, desc });

renderConteudos();

}

function renderConteudos() {

let html = "";

conteudos.forEach(c => {

html += `
<div class="card">
<h3>${c.titulo}</h3>
<p>${c.desc}</p>
</div>
`;

});

document.getElementById("listaConteudos").innerHTML = html;

}


/* iniciar */

abrirAvisos();

function abrirIA() {

document.getElementById("titulo")
.innerText = "IA Auxiliar 🤖";

document.getElementById("conteudo")
.innerHTML = `

<div class="ia-box">

<h3>Gerador de Atividades</h3>

<input
id="temaIA"
placeholder="Digite o tema..."
>

<button onclick="gerarAtividadeIA()">
Gerar Atividade
</button>

<div id="resultadoIA"></div>

</div>

`;

}
function gerarAtividadeIA() {

let tema =
document.getElementById("temaIA").value;

if (!tema) return;

let atividade = `

<h3>Atividade sobre ${tema}</h3>

<p>1. Explique o conceito de ${tema}.</p>

<p>2. Cite um exemplo prático.</p>

<p>3. Resolva um exercício relacionado.</p>

<button onclick="usarAtividade('${tema}')">
Usar esta atividade
</button>

`;

document.getElementById("resultadoIA")
.innerHTML = atividade;

}

function usarAtividade(tema) {

atividades.push("Atividade sobre " + tema);

alert("Atividade adicionada!");

localStorage.setItem(
"atividades",
JSON.stringify(atividades)
);

renderAtividades();

document.getElementById("novaAtividade").value = "";

}

function voltarInicio() {

localStorage.removeItem("usuarioLogado");

window.location.href = "index.html";

}