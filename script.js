// Exercício 1: verificar idade no console.
const idadeExemplo = 20;
if (idadeExemplo >= 18) {
  console.log("Exercício 1: maior de idade.");
} else {
  console.log("Exercício 1: menor de idade.");
}

// Exercício 2: contar de 1 a 10.
console.log("Exercício 2: contagem de 1 a 10");
for (let numero = 1; numero <= 10; numero += 1) {
  console.log(numero);
}

// Exercício 3: percorrer uma lista com forEach.
const tecnologias = ["HTML", "CSS", "JavaScript", "Git"];
console.log("Exercício 3: tecnologias");
tecnologias.forEach((tecnologia) => console.log(tecnologia));

// Exercício 4: trocar o texto do título ao clicar.
const tituloDemo = document.querySelector("#titulo-demo");
document.querySelector("#botao-titulo").addEventListener("click", () => {
  tituloDemo.textContent = "O texto do título foi alterado!";
});

// Exercício 5: alternar uma classe CSS.
const caixaDemo = document.querySelector("#caixa-demo");
document.querySelector("#botao-caixa").addEventListener("click", () => {
  caixaDemo.classList.toggle("ativa");
});

// Exercício 6: ler o valor de um input.
const textoEntrada = document.querySelector("#texto-entrada");
const textoResultado = document.querySelector("#texto-resultado");
document.querySelector("#botao-texto").addEventListener("click", () => {
  textoResultado.textContent = textoEntrada.value || "Digite um texto primeiro.";
});

// Exercício 7: validar idade informada.
const idadeEntrada = document.querySelector("#idade-entrada");
const idadeResultado = document.querySelector("#idade-resultado");
document.querySelector("#botao-idade").addEventListener("click", () => {
  const idade = Number(idadeEntrada.value);
  if (idadeEntrada.value === "" || idade < 0) {
    idadeResultado.textContent = "Digite uma idade válida.";
  } else if (idade >= 18) {
    idadeResultado.textContent = "Acesso liberado";
  } else {
    idadeResultado.textContent = "Acesso negado";
  }
});

// Exercício 8: criar e inserir um item na lista.
const listaFixa = document.querySelector("#lista-fixa");
document.querySelector("#botao-item-fixo").addEventListener("click", () => {
  const item = document.createElement("li");
  item.textContent = "Novo item";
  listaFixa.appendChild(item);
});

// Exercício 9: adicionar um item digitado e removê-lo ao clicar.
const itemEntrada = document.querySelector("#item-entrada");
const listaItens = document.querySelector("#lista-itens");
document.querySelector("#botao-item").addEventListener("click", () => {
  const texto = itemEntrada.value.trim();
  if (texto === "") {
    itemEntrada.focus();
    return;
  }

  const item = document.createElement("li");
  item.textContent = texto;
  item.title = "Clique para remover";
  item.addEventListener("click", () => item.remove());
  listaItens.appendChild(item);
  itemEntrada.value = "";
  itemEntrada.focus();
});

// Exercício 10: enviar o formulário sem recarregar a página.
const formularioNome = document.querySelector("#form-nome");
const nomeEntrada = document.querySelector("#nome-entrada");
const formResultado = document.querySelector("#form-resultado");
formularioNome.addEventListener("submit", (event) => {
  event.preventDefault();
  formResultado.textContent = `Confirmação: formulário enviado por ${nomeEntrada.value.trim()}.`;
});
