
let tarefas = [];

document.getElementById("adicionar").addEventListener("click", adicionar);
document.getElementById("todas").addEventListener("click", mostrarTodas);
document.getElementById("filtrar").addEventListener("click", mostrarConcluidas);

function adicionar() {
    let texto = document.getElementById("tarefa").value;

    if (texto == "") {
        alert("Digite uma tarefa");
        return;
    }

    tarefas.push({ nome: texto, feita: false });

    document.getElementById("tarefa").value = "";

    mostrarTodas();
}

function mostrarTodas() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    for (let i = 0; i < tarefas.length; i++) {
        let item = document.createElement("li");

        item.innerHTML = tarefas[i].nome;

        let botao = document.createElement("button");
        botao.innerText = "Concluir";

        botao.addEventListener("click", function() {
            tarefas[i].feita = true;
            mostrarTodas();
        });

        item.appendChild(botao);
        lista.appendChild(item);
    }

    atualizar();
}

function mostrarConcluidas() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    for (let i = 0; i < tarefas.length; i++) {
        if (tarefas[i].feita == true) {
            lista.innerHTML += "<li>" + tarefas[i].nome + " ✔</li>";
        }
    }
}

function atualizar() {
    let total = tarefas.length;
    let concluidas = 0;

    for (let i = 0; i < tarefas.length; i++) {
        if (tarefas[i].feita == true) {
            concluidas++;
        }
    }

    document.getElementById("total").innerText = total;
    document.getElementById("concluidas").innerText = concluidas;
}
