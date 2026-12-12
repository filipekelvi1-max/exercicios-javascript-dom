const formulario = document.getElementById("formulario-tarefa");
const campoTarefa = document.getElementById("campo-tarefa");
const listaTarefas = document.getElementById("lista-tarefas");
const chaveDoArmazenamento = "minhas-tarefas-v1";

function carregarTarefas() {
  try {
    const dadosSalvos = localStorage.getItem(chaveDoArmazenamento);
    const tarefasSalvas = dadosSalvos ? JSON.parse(dadosSalvos) : [];

    if (!Array.isArray(tarefasSalvas)) return [];

    return tarefasSalvas.filter((tarefa) =>
      tarefa &&
      (typeof tarefa.id === "string" || typeof tarefa.id === "number") &&
      typeof tarefa.texto === "string" &&
      typeof tarefa.concluida === "boolean"
    );
  } catch {
    return [];
  }
}

let tarefas = carregarTarefas();

function salvarTarefas() {
  localStorage.setItem(chaveDoArmazenamento, JSON.stringify(tarefas));
}

function adicionarTarefa(texto) {
  const textoTratado = texto.trim();
  if (!textoTratado) return;

  tarefas.push({
    id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
    texto: textoTratado,
    concluida: false,
  });

  salvarTarefas();
  renderizarTarefas();
}

function alternarTarefa(id) {
  tarefas = tarefas.map((tarefa) =>
    tarefa.id === id
      ? { ...tarefa, concluida: !tarefa.concluida }
      : tarefa
  );

  salvarTarefas();
  renderizarTarefas();
}

function removerTarefa(id) {
  tarefas = tarefas.filter((tarefa) => tarefa.id !== id);
  salvarTarefas();
  renderizarTarefas();
}

function renderizarTarefas() {
  listaTarefas.innerHTML = "";

  if (tarefas.length === 0) {
    const mensagem = document.createElement("li");
    mensagem.className = "mensagem-vazia";
    mensagem.textContent = "Sua lista está vazia. Que tal adicionar uma tarefa?";
    listaTarefas.append(mensagem);
    return;
  }

  tarefas.forEach((tarefa) => {
    const item = document.createElement("li");
    item.className = "tarefa";
    if (tarefa.concluida) item.classList.add("concluida");

    const checkbox = document.createElement("input");
    checkbox.className = "checkbox-tarefa";
    checkbox.type = "checkbox";
    checkbox.checked = tarefa.concluida;
    checkbox.setAttribute("aria-label", `Marcar ${tarefa.texto} como concluída`);
    checkbox.addEventListener("change", () => alternarTarefa(tarefa.id));

    const texto = document.createElement("span");
    texto.className = "texto-tarefa";
    texto.textContent = tarefa.texto;

    const botaoExcluir = document.createElement("button");
    botaoExcluir.className = "botao botao-excluir";
    botaoExcluir.type = "button";
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.setAttribute("aria-label", `Excluir ${tarefa.texto}`);
    botaoExcluir.addEventListener("click", () => removerTarefa(tarefa.id));

    item.append(checkbox, texto, botaoExcluir);
    listaTarefas.append(item);
  });
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const texto = campoTarefa.value.trim();
  if (!texto) {
    campoTarefa.focus();
    return;
  }

  adicionarTarefa(texto);
  formulario.reset();
  campoTarefa.focus();
});

renderizarTarefas();
