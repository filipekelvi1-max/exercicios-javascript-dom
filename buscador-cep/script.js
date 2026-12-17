const formCep = document.querySelector("#form-cep");
const inputCep = document.querySelector("#input-cep");
const btnBuscar = document.querySelector("#btn-buscar");
const mensagem = document.querySelector("#mensagem");
const resultado = document.querySelector("#resultado");
const resCep = document.querySelector("#res-cep");
const resLogradouro = document.querySelector("#res-logradouro");
const resBairro = document.querySelector("#res-bairro");
const resCidade = document.querySelector("#res-cidade");

function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = tipo;
}

async function buscarCep(cep) {
  mostrarMensagem("Buscando endereço...", "info");
  resultado.classList.add("oculto");
  btnBuscar.disabled = true;

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

    if (!resposta.ok) {
      throw new Error("Não foi possível consultar o CEP. Tente novamente.");
    }

    const dados = await resposta.json();

    if (dados.erro) {
      throw new Error("CEP não encontrado. Confira os números e tente novamente.");
    }

    resCep.textContent = dados.cep || "Não informado";
    resLogradouro.textContent = dados.logradouro || "Não informado";
    resBairro.textContent = dados.bairro || "Não informado";
    resCidade.textContent = [dados.localidade, dados.uf].filter(Boolean).join(" / ") || "Não informado";

    mostrarMensagem("", "");
    resultado.classList.remove("oculto");
  } catch (erro) {
    mostrarMensagem(erro.message || "Ocorreu um erro inesperado. Tente novamente.", "erro");
    resultado.classList.add("oculto");
  } finally {
    btnBuscar.disabled = false;
  }
}

formCep.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const cepLimpo = inputCep.value.replace(/\D/g, "");

  if (cepLimpo.length !== 8) {
    resultado.classList.add("oculto");
    mostrarMensagem("Digite um CEP válido com exatamente 8 números.", "erro");
    inputCep.focus();
    return;
  }

  buscarCep(cepLimpo);
});

inputCep.addEventListener("input", () => {
  const numeros = inputCep.value.replace(/\D/g, "").slice(0, 8);
  inputCep.value = numeros.length > 5
    ? `${numeros.slice(0, 5)}-${numeros.slice(5)}`
    : numeros;
  if (mensagem.classList.contains("erro")) mostrarMensagem("", "");
});
