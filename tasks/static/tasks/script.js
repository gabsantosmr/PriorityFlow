// Busca o token de segurança do HTML
const csrfToken = document.querySelector('[name=csrfmiddlewaretoken]').value;

// Carrega as tarefas do Banco de Dados logo que a página abre
document.addEventListener("DOMContentLoaded", carregarTarefas);

function carregarTarefas() {
    fetch('/api/tasks/')
        .then(response => response.json())
        .then(data => renderTasks(data));
}

function addTask() {
    const taskInput = document.getElementById('taskInput');
    const importance = document.getElementById('importanceSelect').value;
    const urgency = document.getElementById('urgencySelect').value;
    
    if (taskInput.value.trim() === '') {
        alert('Por favor, digite uma tarefa.');
        return;
    }

    // Envia os dados para o Python (Django)
    fetch('/api/tasks/add/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': csrfToken
        },
        body: JSON.stringify({
            texto: taskInput.value,
            importante: importance,
            urgente: urgency
        })
    }).then(() => {
        taskInput.value = '';
        carregarTarefas(); // Atualiza a lista com os dados do banco
    });
}

function renderTasks(tasks) {
    const taskTableBody = document.getElementById('taskTableBody');
    taskTableBody.innerHTML = ''; 

    tasks.forEach((task) => {
        const row = document.createElement('tr');
        
        const priorityCell = document.createElement('td');
        priorityCell.textContent = `P${task.prioridade}`; 

        const taskCell = document.createElement('td');
        taskCell.textContent = task.texto;

        row.appendChild(priorityCell);
        row.appendChild(taskCell);

        if (task.concluida) {
            row.classList.add('done');
        }

        // Passa o ID do Banco de Dados para a função
        row.onclick = () => toggleDone(task.id); 

        taskTableBody.appendChild(row);
    });
}

function toggleDone(taskId) {
    // Pede ao Python para alterar o status no Banco de Dados
    fetch(`/api/tasks/toggle/${taskId}/`, {
        method: 'POST',
        headers: {
            'X-CSRFToken': csrfToken
        }
    }).then(() => carregarTarefas());
}