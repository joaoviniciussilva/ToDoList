// Selecionando os elementos do HTML que vou usar
const inputTarefa = document.getElementById('nova-tarefa');
const btnAdicionar = document.getElementById('btn-adicionar');
const listaTarefas = document.getElementById('lista-tarefas');

// Criando a função que adiciona a tarefa
function adicionarTarefa() {
    const textoTarefa = inputTarefa.value.trim(); // .trim() remove espaços inúteis antes e depois

    // Validação básica para não adicionar texto vazio
    if (textoTarefa === "") {
        alert("Por favor, digite uma tarefa!");
        return; 
    }

    // Criando o elemento <li> que vai representar a linha da tarefa
    const novoItem = document.createElement('li');

    // Criando o elemento checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';

    // Criando um elemento de texto para segurar o nome da tarefa
    const spanTexto = document.createElement('span');
    spanTexto.textContent = textoTarefa;

    //  Adicionando a lógica do check
    checkbox.addEventListener('change', function() {
        if (checkbox.checked) {
            spanTexto.style.textDecoration = 'line-through';
            spanTexto.style.color = '#888'; // Deixa o texto cinza
        } else {
            spanTexto.style.textDecoration = 'none';
            spanTexto.style.color = '#000'; // Volta ao texto normal
        }
    });

    //  Colocando o checkbox e o texto dentro do <li>, e depois o <li> dentro da <ul>
    novoItem.appendChild(checkbox);
    novoItem.appendChild(spanTexto);
    listaTarefas.appendChild(novoItem);

    // Limpando o campo de input e colocando o foco do teclado de volta nele
    inputTarefa.value = "";
    inputTarefa.focus();
}

//  Adicionando o clique do botão para disparar a função
btnAdicionar.addEventListener('click', adicionarTarefa);

//    Fazendo funcionar usando a tecla Enter
inputTarefa.addEventListener('keypress', function(evento) {
    if (evento.key === 'Enter') {
        adicionarTarefa();
    }
});