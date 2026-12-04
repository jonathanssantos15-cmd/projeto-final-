
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

let campo = document.getElementById("taskInput");
let lista = document.getElementById("taskList");

function mostrar() {
    lista.innerHTML = "";

    for (let i = 0; i < tarefas.length; i++)
   {
 let item = document.createElement("div");

  let nome = document.createElement("span");
 let excluir = document.createElement("button");
 nome.textContent = tarefas[i].nome;
 let check = document.createElement("input");
  check.type = "checkbox";
    check.checked = tarefas[i].concluida;
  check.onclick = function() {
   tarefas[i].concluida = check.checked;
    salvar();
        };
   excluir.textContent = "Excluir";
        excluir.onclick = function() {
    tarefas.splice(i, 1);
            salvar();
        };

        item.appendChild(check);
        item.appendChild(nome);
        item.appendChild(excluir);
        lista.appendChild(item);
    }

    let concluidas = 0;

for (let i = 0; i < tarefas.length; i++) {
    if (tarefas[i].concluida == true) {
 concluidas++;
    }
}

document.getElementById("totalTasks").textContent = tarefas.length;
    document.getElementById("completedTasks").textContent = concluidas;
    document.getElementById("emptyMessage").style.display =
        tarefas.length == 0 ? "block" : "none";
}

function salvar() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
    mostrar();
}

document.getElementById("taskForm").onsubmit = function(event) {
    event.preventDefault();

    if (campo.value == "") {
        alert("Digite uma tarefa!");
    } else {
         tarefas.push({

 nome: campo.value,
 concluida: false
    });
campo.value = "";
        salvar();
    }
};
