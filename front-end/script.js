// Define a URL base da nossa API
// É o mesmo endereço que o 'app.py' está rodando
const API_URL = 'http://127.0.0.1:5000/tarefas';

// Seleciona os elementos do HTML que vamos precisar
const formTarefa = document.getElementById('form-tarefa');
const inputTitulo = document.getElementById('input-titulo');
const inputDescricao = document.getElementById('input-descricao');
const listaTarefas = document.getElementById('lista-tarefas');

/**
 * Função [READ]: Busca todas as tarefas da API e as exibe na tela.
 */
async function carregarTarefas() {
    // Limpa a lista atual para não duplicar
    listaTarefas.innerHTML = ''; 

    try {
        // 1. Faz a requisição GET para a API
        const response = await fetch(API_URL);
        
        // 2. Converte a resposta em JSON
        const tarefas = await response.json();

        // 3. Itera (passa por) cada tarefa e a "desenha" na tela
        tarefas.forEach(tarefa => {
            adicionarTarefaNaLista(tarefa);
        });

    } catch (error) {
        console.error('Erro ao carregar tarefas:', error);
    }
}

/**
 * Função [Helper]: Recebe um objeto 'tarefa' e o adiciona no HTML (na lista <ul>).
 */
function adicionarTarefaNaLista(tarefa) {
    // Cria um novo item de lista (<li>)
    const li = document.createElement('li');
    
    // Adiciona a classe 'concluida' se a tarefa estiver concluída
    if (tarefa.concluida) {
        li.classList.add('concluida');
    }

    // Define o conteúdo HTML do <li>
    // Usamos data-id para guardar o ID da tarefa no próprio HTML
    li.innerHTML = `
        <span>${tarefa.titulo} (ID: ${tarefa.id})</span>
        <div data-id="${tarefa.id}">
            <button class="btn-concluir">${tarefa.concluida ? 'Desfazer' : 'Concluir'}</button>
            <button class="btn-deletar">Deletar</button>
        </div>
    `;

    // Adiciona o <li> na lista <ul>
    listaTarefas.appendChild(li);
}

/**
 * Função [CREATE]: É chamada quando o formulário é enviado.
 */
async function handleFormSubmit(event) {
    // Impede o comportamento padrão do formulário (recarregar a página)
    event.preventDefault(); 

    // Pega os valores dos inputs
    const titulo = inputTitulo.value;
    const descricao = inputDescricao.value;

    // Se o título estiver vazio, não faz nada
    if (!titulo) {
        alert('O título é obrigatório!');
        return;
    }

    // Monta o objeto (JSON) da nova tarefa
    const novaTarefa = {
        titulo: titulo,
        descricao: descricao
    };

    try {
        // 1. Faz a requisição POST, enviando a nova tarefa no 'body'
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json', // Avisa a API que estamos enviando JSON
            },
            body: JSON.stringify(novaTarefa) // Converte o objeto JS em texto JSON
        });

        // 2. Pega a tarefa criada (com o ID) de volta da API
        const tarefaCriada = await response.json();

        // 3. Adiciona a nova tarefa na lista (sem precisar recarregar a página)
        adicionarTarefaNaLista(tarefaCriada);

        // 4. Limpa os campos do formulário
        inputTitulo.value = '';
        inputDescricao.value = '';

    } catch (error) {
        console.error('Erro ao criar tarefa:', error);
    }
}

/**
 * Função [UPDATE / DELETE]: É chamada quando clicamos em qualquer lugar da lista <ul>.
 */
async function handleListaClick(event) {
    const target = event.target; // O elemento exato que foi clicado (ex: o botão)
    
    // Pega o elemento <div> pai, onde guardamos o 'data-id'
    const divPai = target.closest('div'); 
    
    if (!divPai) return; // Se clicou fora dos botões, não faz nada

    const idTarefa = divPai.dataset.id; // Pega o ID da tarefa (ex: "1")

    // --- Ação [DELETE] ---
    if (target.classList.contains('btn-deletar')) {
        try {
            await fetch(`${API_URL}/${idTarefa}`, {
                method: 'DELETE'
            });
            
            // Remove a tarefa da tela (o <li> pai do <div> pai)
            divPai.parentElement.remove();

        } catch (error) {
            console.error('Erro ao deletar tarefa:', error);
        }
    }

    // --- Ação [UPDATE] ---
    if (target.classList.contains('btn-concluir')) {
        // Pega o <li> pai para saber se a tarefa JÁ ESTAVA concluída
        const liPai = divPai.parentElement;
        const estaConcluida = liPai.classList.contains('concluida');

        // O JSON que vamos enviar (o status INVERTIDO do atual)
        const dadosUpdate = {
            concluida: !estaConcluida 
        };

        try {
            await fetch(`${API_URL}/${idTarefa}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(dadosUpdate)
            });

            // Atualiza a aparência na tela (recarregando tudo)
            // Poderíamos fazer isso de forma mais inteligente, mas recarregar é mais simples
            carregarTarefas();

        } catch (error) {
            console.error('Erro ao atualizar tarefa:', error);
        }
    }
}


// --- Inicialização ---

// 1. Registra o "escutador" do formulário
formTarefa.addEventListener('submit', handleFormSubmit);

// 2. Registra o "escutador" da lista (para os botões de Concluir/Deletar)
listaTarefas.addEventListener('click', handleListaClick);

// 3. Carrega as tarefas da API assim que a página é aberta
carregarTarefas();