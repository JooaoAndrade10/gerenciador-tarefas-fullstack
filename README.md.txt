🚀 Gerenciador de Tarefas Full-Stack
Projeto acadêmico de uma aplicação web completa (Full-Stack) no estilo "To-Do List", desenvolvido como parte dos estudos em Análise e Desenvolvimento de Sistemas.

O objetivo foi construir uma API RESTful em Python (Flask) que gerencia um banco de dados MySQL e é consumida por um front-end em JavaScript puro (Vanilla JS), cobrindo todo o ciclo de desenvolvimento (CRUD).



🖥️ Visualização
( Instrução para você: Tire um print ou faça um GIF da sua aplicação funcionando e adicione aqui! Para isso: 1. Adicione o arquivo de imagem (ex: demo.gif) na pasta do seu projeto. 2. Mude a linha abaixo para ![Demo da Aplicação](demo.gif))



✨ Funcionalidades Principais
[C]reate (Criar): Adicione novas tarefas com título e descrição através de um formulário.

[R]ead (Ler): Listar todas as tarefas cadastradas no banco de dados assim que a página é incluída.

[U]pdate (Atualizar): Marcar uma tarefa como "Concluída" ou "Pendente". O estilo visual e o texto do botão mudam dinamicamente.

[D]elete (Deletar): Remove tarefas do banco de dados.



🛠️ Tecnologias Utilizadas
Este projeto foi construído "do zero" utilizando a seguinte pilha:

Back-end
Python 3: Linguagem principal da lógica de negócio.

Flask: Micro-framework web para a criação do servidor e da API RESTful.

SQLAlchemy (Flask-SQLAlchemy): ORM (Object-Relational Mapper) para modelar tabelas e interagir com o banco de dados de formato "pythonica".

PyMySQL: Driver de conexão entre o Python e o servidor MySQL.

Flask-CORS: Extensão para permitir que o front-end (em um domínio diferente) acesse uma API.

Front-end
HTML5: Estrutura semântica da página.

CSS3: Estilização moderna para uma interface limpa e responsiva.

JavaScript (Vanilla JS): Sem uso de frameworks (como React ou Angular). Todo o consumo da API (com fetch), manipulação do DOM e gerenciamento de eventos foram feitos com JavaScript puro (ES6+), utilizando async/await.

Banco de Dados & Ferramentas
MySQL Server: Banco de dados relacional para armazenar as tarefas.

Postman: Ferramenta utilizada para testar e validar todos os endpoints da API durante o desenvolvimento.

🏃 Como Rodar o Projeto Localmente
Siga os passos abaixo para executar a aplicação em sua máquina.

Pré-requisitos
Python 3

Servidor MySQL(ou XAMPP, WAMP, etc.)

Git(para clonar o projeto)

1. Clonar o Repositório

# Clone este repositório
# git clone https://github.com/JooaoAndrade10/projeto-lista-tarefas-fullstack.git

# Entre na pasta do projeto
$ cd projeto-lista-fullstack

2. Configurar o Banco de Dados (MySQL)
Abra seu cliente MySQL preferido (MySQL Workbench, DBeaver, etc.).

Execute o script SQL abaixo para criar o banco de dados que a aplicação vai usar:
CREATE DATABASE task_manager_db;

3. Configurar e rodar o back-end
Navegue até a pasta backend:
$ cd backend

Crie e ative um ambiente virtual:
# Crie o venv
$ python -m venv venv

# Ative o venv no Windows
$ .\venv\Scripts\activate

# (Ou no Mac/Linux: source venv/bin/activate)

( Instrução para você: Crie o arquivo requirements.txtrodando pip freeze > requirements.txtno seu terminal (com o (venv)ativo) e suba ele para o GitHub.)

Instale as dependências do projeto:
(venv) $ pip install -r requirements.txt

Importante: Abra o arquivo app.pye configure sua senha do MySQL na linha password = 'SUA_SENHA_AQUI'.

Inicie o servidor Flask:
(venv) $ python app.py
Pronto! O servidor back-end estará rodando em http://127.0.0.1:5000.

4. Executar o Front-end
O front-end é específico e não precisa de instalação.

Abra a pasta frontendno seu explorador de arquivos.

Dê um clique duplo no arquivoindex.html .

O aplicativo será aberto diretamente no seu navegador padrão e já estará conectado ao back-end.

📡 Endpoints da API
Uma API construída no back-end segue os padrões RESTful:

Método,Rota,Descrição
GET,/tarefas,Lista todas as tarefas cadastradas.
POST,/tarefas,Cria uma nova tarefa.
PUT,/tarefas/<id>,Atualiza o status (concluído/pendente) de uma tarefa.
DELETE,/tarefas/<id>,Exclua uma tarefa específica.

✒️ Autor
Projeto desenvolvido por [João Vitor Vieira de Andrade]