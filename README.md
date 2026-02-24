# PriorityFlow - Gestão Inteligente de Tarefas

O **PriorityFlow** é um sistema de organização de rotinas desenvolvido para resolver a alta demanda de tarefas no **LabMaker (IFB)**. Ele utiliza a Matriz de Eisenhower para classificar automaticamente o que é urgente e importante.

## 🛠 Tecnologias Utilizadas (Requisitos Edital 12/2026)
- [cite_start]**Backend:** Python e Django [cite: 24, 25]
- [cite_start]**Banco de Dados:** PostgreSQL [cite: 26]
- [cite_start]**Frontend:** HTML5, CSS3 e JavaScript (ES6+) [cite: 29, 30, 31]
- [cite_start]**Infraestrutura:** Docker e Docker Compose [cite: 33]
- [cite_start]**Sistema Operacional de Desenvolvimento:** Linux (Ubuntu/WSL2) [cite: 34]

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
