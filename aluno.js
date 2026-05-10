
function sair() {

localStorage.removeItem("tipoUsuario");

window.location.href = "index.html";

}
function abrirSalas() {

document.getElementById("titulo")
.innerText = "Salas 📚";

document.getElementById("conteudo")
.innerHTML = `

<div class="card">
<h3>📚 Matemática</h3>
<p>Aulas e exercícios disponíveis</p>
</div>

<div class="card">
<h3>📚 Português</h3>
<p>Conteúdo atualizado</p>
</div>

<div class="card">
<h3>📚 História</h3>
<p>Atividades da semana</p>
</div>

`;

}
function abrirAtividades() {

document.getElementById("titulo")
.innerText = "Atividades 📝";

/* pega atividades */

let atividades =
JSON.parse(localStorage.getItem("atividades"))
|| [];

let html = "";

if (atividades.length === 0) {

html = `
<div class="card">
Nenhuma atividade disponível
</div>
`;

} else {

atividades.forEach(atv => {

html += `
<div class="card">
📝 ${atv}
</div>
`;

});

}

document.getElementById("conteudo")
.innerHTML = html;

}


/* AVISOS */

function abrirAvisos() {

document.getElementById("titulo")
.innerText = "Avisos 📢";

/* pega os avisos */

let avisos =
JSON.parse(localStorage.getItem("avisos"))
|| [];

let html = "";

if (avisos.length === 0) {

html = `
<div class="card">
Nenhum aviso disponível
</div>
`;

} else {

avisos.forEach(aviso => {

html += `
<div class="card">
📢 ${aviso}
</div>
`;

});

}

document.getElementById("conteudo")
.innerHTML = html;

}


/* CALENDÁRIO */

function abrirCalendario() {

document.getElementById("titulo").innerText = "Calendário";

let dias = "";

for (let i = 1; i <= 30; i++) {

dias += `<div class="dia">${i}</div>`;

}

document.getElementById("conteudo").innerHTML = `
<div class="calendario">${dias}</div>
`;

}


/* CHAT AI */

function abrirChat() {

document.getElementById("titulo").innerText = "Chat AI";

document.getElementById("conteudo").innerHTML = `

<div class="chat-box" id="chat"></div>

<input id="input" placeholder="Digite..." />

<button onclick="enviar()">Enviar</button>

`;

}


function enviar() {

let input = document.getElementById("input");

let texto = input.value;

if (!texto) return;

let chat = document.getElementById("chat");

chat.innerHTML += `<div class="msg user">${texto}</div>`;

setTimeout(() => {

chat.innerHTML += `<div class="msg">Resposta da AI 🤖</div>`;

chat.scrollTop = chat.scrollHeight;

}, 500);

input.value = "";

}


/* iniciar com salas */

abrirSalas();

function voltarInicio() {

localStorage.removeItem("usuarioLogado");

window.location.href = "index.html";

}