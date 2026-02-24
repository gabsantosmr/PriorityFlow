# PriorityFlow - Gestão Inteligente de Tarefas

O **PriorityFlow** é um sistema de organização de rotinas que desenvolvi para resolver a alta demanda de tarefas no **LabMaker (IFB)**. Ele utiliza a Matriz de Eisenhower para classificar automaticamente o que é urgente e importante.

## 🛠 Tecnologias Utilizadas
- **Backend:** Python e Django
- **Banco de Dados:** PostgreSQL
- **Frontend:** HTML5, CSS3 e JavaScript (ES6+)
- **Infraestrutura:** Docker e Docker Compose

## 🚀 Como Rodar o Projeto
Este projeto foi totalmente conteinerizado com Docker para garantir a paridade de ambiente.

1. Certifique-se de ter o Docker instalado.
2. Clone o repositório: `git clone https://github.com/seu-usuario/PriorityFlow.git`
3. Na pasta do projeto, execute:
   ```bash
   docker-compose up --build
4. Acesse no navegador: http://localhost:8000

##🧠 Lógica de Priorização
O sistema automatiza a classificação em 4 níveis:

P1: Urgente e Importante (Fazer agora)

P2: Importante mas Não Urgente (Agendar)

P3: Urgente mas Não Importante (Delegar)

P4: Nem Urgente nem Importante (Eliminar)
