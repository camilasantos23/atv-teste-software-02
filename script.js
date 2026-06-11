
let tarefas = [];
let proximoId = 1;

function cadastrarTarefa(titulo, prioridade = 'Baixa') { // RF-01 e RF-02
    if (!titulo) return null;
    const nova = { id: proximoId++, titulo, prioridade, status: 'Pendente' };
    tarefas.push(nova);
    return nova;
}

function cancelarTarefa(id) { // RF-03
    const tarefa = tarefas.find(t => t.id === id);
    if (tarefa) tarefa.status = 'Cancelada';
    return tarefa;
}

function finalizarTarefa(id) { // RF-04
    const tarefa = tarefas.find(t => t.id === id);
    if (tarefa) tarefa.status = 'Finalizada';
    return tarefa;
}

function listarExistentes() { // RF-05
    return tarefas.filter(t => t.status !== 'Finalizada' && t.status !== 'Cancelada');
}

function listarFinalizadas() { // RF-06
    return tarefas.filter(t => t.status === 'Finalizada');
}

function pesquisarPorTitulo(termo) { // RF-07
    return tarefas.filter(t => t.titulo.toLowerCase().includes(termo.toLowerCase()));
}

function atualizarTela(dadosParaExibir = null) {
    const listaTarefas = document.getElementById('lista-tarefas');
    const listaFinalizadas = document.getElementById('lista-finalizadas');
    
    // Evita que quebre se rodarmos o script fora do index.html (nos testes)
    if (!listaTarefas || !listaFinalizadas) return; 

    listaTarefas.innerHTML = '';
    listaFinalizadas.innerHTML = '';

    // Se houver uma pesquisa ativa, usa os dados filtrados, senão usa a listagem normal
    const existentes = dadosParaExibir ? dadosParaExibir.filter(t => t.status !== 'Finalizada' && t.status !== 'Cancelada') : listarExistentes();
    const finalizadas = listarFinalizadas();

    existentes.forEach(t => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>[${t.prioridade}] ${t.titulo} (${t.status})</span>
            <div>
                <button class="btn-finalizar" onclick="aoFinalizar(${t.id})">✓</button>
                <button class="btn-cancelar" onclick="aoCancelar(${t.id})">X</button>
            </div>
        `;
        listaTarefas.appendChild(li);
    });

    finalizadas.forEach(t => {
        const li = document.createElement('li');
        li.innerText = `[${t.prioridade}] ${t.titulo} - Tradada como: ${t.status}`;
        listaFinalizadas.appendChild(li);
    });
}

// --- CAPTURA DE EVENTOS DO USUÁRIO ---
const form = document.getElementById('form-tarefa');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const titulo = document.getElementById('titulo-tarefa').value;
        const prioridade = document.getElementById('prioridade-tarefa').value;
        cadastrarTarefa(titulo, prioridade);
        document.getElementById('titulo-tarefa').value = '';
        atualizarTela();
    });
}

const busca = document.getElementById('busca-tarefa');
if (busca) {
    busca.addEventListener('input', function(e) {
        const resultados = pesquisarPorTitulo(e.target.value);
        atualizarTela(resultados);
    });
}

function aoFinalizar(id) { finalizarTarefa(id); atualizarTela(); }
function aoCancelar(id) { cancelarTarefa(id); atualizarTela(); }