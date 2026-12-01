
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

let campo = document.getElementById("taskInput");
let lista = document.getElementById("taskList");

function mostrar() {
    lista.innerHTML = "";

    for (let i = 0; i < tarefas.length; i++) {
        let item = document.createElement("div");
        item.className = "task-item";

        let check = document.createElement("input");
        check.type = "checkbox";
        check.checked = tarefas[i].concluida;
        check.className = "task-check";

        check.onclick = function() {
            tarefas[i].concluida = check.checked;
            salvar();
        };

        let nome = document.createElement("span");
        nome.textContent = tarefas[i].nome;

        let excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "delete-button";

        excluir.onclick = function() {
            tarefas.splice(i, 1);
            salvar();
        };
        item.appendChild(nome);
        item.appendChild(excluir);
        lista.appendChild(item);
    }

    document.getElementById("emptyMessage").style.display =
        tarefas.length == 0 ? "block" : "none";

    let concluidas = 0;

    for (let i = 0; i < tarefas.length; i++) {
        if (tarefas[i].concluida) {
            concluidas++;
        }
    }

    document.getElementById("totalTasks").textContent = tarefas.length;
    document.getElementById("completedTasks").textContent = concluidas;
    document.getElementById("pendingTasks").textContent = tarefas.length - concluidas;
    document.getElementById("taskCounter").textContent = tarefas.length + " tarefas";
}

function salvar() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
    mostrar();
}

document.getElementById("taskForm").onsubmit = function(event) {
    event.preventDefault();

    if (campo.value.trim() == "") {
        alert("Digite uma tarefa!");
    } else {
        tarefas.push({
            nome: campo.value.trim(),
            concluida: false
        });

        campo.value = "";
        salvar();
    }
};

mostrar();
