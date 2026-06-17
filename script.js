function gerarCV(){

const nome =
document.getElementById("nome").value;

const email =
document.getElementById("email").value;

const telefone =
document.getElementById("telefone").value;

const formacao =
document.getElementById("formacao").value;

const experiencia =
document.getElementById("experiencia").value;

const habilidades =
document.getElementById("habilidades").value;

document.getElementById("resultado").innerHTML = `
<h2>${nome}</h2>

<p><b>Email:</b> ${email}</p>

<p><b>Telefone:</b> ${telefone}</p>

<h3>Formação</h3>
<p>${formacao}</p>

<h3>Experiência</h3>
<p>${experiencia}</p>

<h3>Habilidades</h3>
<p>${habilidades}</p>
`;
}
