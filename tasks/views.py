from django.shortcuts import render
from django.http import JsonResponse
from .models import Task
import json

# Carrega a página HTML
def index(request):
    return render(request, 'tasks/index.html')

# Envia as tarefas do Banco para o JS
def listar_tarefas(request):
    tasks = list(Task.objects.order_by('prioridade').values('id', 'texto', 'prioridade', 'concluida'))
    return JsonResponse(tasks, safe=False)

# Recebe a nova tarefa do JS e salva no PostgreSQL
def adicionar_tarefa(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        nova_tarefa = Task(
            texto=data['texto'],
            importante=data['importante'] == 'important',
            urgente=data['urgente'] == 'urgent'
        )
        nova_tarefa.save()
        return JsonResponse({'status': 'ok'})

# Marca como concluída
def concluir_tarefa(request, task_id):
    tarefa = Task.objects.get(id=task_id)
    tarefa.concluida = not tarefa.concluida
    tarefa.save()
    return JsonResponse({'status': 'ok'})