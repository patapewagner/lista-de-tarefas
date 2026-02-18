let contador = 0;

let tarefas = [];

let input = document.getElementById('inputTarefa');

let btnAdd = document.getElementById('btn-add');
btnAdd.addEventListener('click', addTarefa);

let main = document.getElementById('areaLista');

function criarTarefaNaTela(id, texto, concluida) {

    let item = document.createElement("div");
    item.classList.add("item");
    item.id = id;

    let itemIcone = document.createElement("div");
    itemIcone.classList.add("item-icone");

    let icone = document.createElement("i");
    icone.classList.add("mdi", "mdi-circle-outline");
    icone.id = "icone_" + id;

    itemIcone.appendChild(icone);
    item.appendChild(itemIcone);

    if (concluida) {
        item.classList.add("clicado");
        icone.classList.remove("mdi-circle-outline");
        icone.classList.add("mdi-check-circle");
    }

    let itemNome = document.createElement("div");
    itemNome.classList.add("item-nome");
    itemNome.innerText = texto;

    item.appendChild(itemNome);

    itemIcone.addEventListener("click", function() {
        marcarTarefa(id);
    });

    itemNome.addEventListener("click", function() {
        marcarTarefa(id);
    });

    let itemBotao = document.createElement("div");
    itemBotao.classList.add("item-botao");

    let botaoDelete = document.createElement("button");
    botaoDelete.classList.add("delete");

    let iconeDelete = document.createElement("i");
    iconeDelete.classList.add("mdi", "mdi-delete");

    botaoDelete.appendChild(iconeDelete);
    itemBotao.appendChild(botaoDelete);
    item.appendChild(itemBotao);

    botaoDelete.addEventListener("click", function() {
        deletar(id);
    });

    main.appendChild(item);
}

function addTarefa() {

    let valorInput = input.value.trim();
    
    if (valorInput !== "") {

        ++contador;

        let novaTarefa = {
            id: contador,
            texto: valorInput,
            concluida: false
        };

        tarefas.push(novaTarefa);
        localStorage.setItem("listaTarefas", JSON.stringify(tarefas));

        criarTarefaNaTela(novaTarefa.id, novaTarefa.texto, novaTarefa.concluida);

        input.value = "";
        input.focus();
    }
}

function deletar(id) {

    tarefas = tarefas.filter(function(tarefa) {
        return tarefa.id !== id;
    });

    localStorage.setItem("listaTarefas", JSON.stringify(tarefas));

    document.getElementById(id).remove();
}
function marcarTarefa(id) {

    var item = document.getElementById(id);
    var icone = document.getElementById('icone_' + id);

    item.parentNode.appendChild(item);

    if (item.classList.contains('clicado')) {

        item.classList.remove('clicado');

        icone.classList.remove('mdi-check-circle');
        icone.classList.add('mdi-circle-outline');

    } else {

        item.classList.add('clicado');

        icone.classList.remove('mdi-circle-outline');
        icone.classList.add('mdi-check-circle');
    }

        tarefas = tarefas.map(function(tarefa) {
        if (tarefa.id === id) {
        tarefa.concluida = !tarefa.concluida;
        }
        return tarefa;
        });

        localStorage.setItem("listaTarefas", JSON.stringify(tarefas));

}

input.addEventListener("keyup", function(event) {

    if (event.key === "Enter"){
        event.preventDefault();
        btnAdd.click();
    } 
});

window.addEventListener("load", function() {

    let tarefasSalvas = localStorage.getItem("listaTarefas");

    if (tarefasSalvas) {

        tarefas = JSON.parse(tarefasSalvas);

        tarefas.forEach(function(tarefa) {

            criarTarefaNaTela(tarefa.id, tarefa.texto, tarefa.concluida);

            if (tarefa.id > contador) {
                contador = tarefa.id;
            }

        });

    }

});