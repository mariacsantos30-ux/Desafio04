const Nome = document.getElementById('Nome');
const Card = document.getElementById('Card');
const Tarefa = document.getElementById('Tarefa');
const btnTarefa = document.getElementById('btnTarefa');

Card.addEventListener('click', CriarTitulo);


function CriarTitulo() {
    // Atalho para criar um novo tiulo
    const NovoTitulo = document.createElement('h2');

    // Incluir um conteudo no titulo
    NovoTitulo.textContent = Nome.value;

    // Incluir elemento criado na pagina html
    Card.appendChild(NovoTitulo);
}

btnTarefa.addEventListener('click', CriarTarefa);

function CriarTarefa() {
    // Atalho para criar um novo tiulo
    const NovaTarefa = document.createElement('li');

    // Incluir um conteudo no titulo
    NovaTarefa.textContent = Tarefa.value;

    // Incluir elemento criado na pagina html
    ListaTarefas.appendChild(NovaTarefa);
}
