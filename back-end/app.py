import os
from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from urllib.parse import quote_plus  # <--- ADICIONE ESTA LINHA

# Inicializando o App Flask
app = Flask(__name__)
CORS(app) # Habilita CORS para permitir que o front-end acesse a API

# --- Configuração do Banco de Dados ---
username = 'root'
password = 'Joaovitor133@' # Coloque sua senha real aqui
hostname = 'localhost'
dbname = 'task_manager_db'

# ADICIONE ESTA LINHA para codificar a senha
safe_password = quote_plus(password)

# MUDE ESTA LINHA para usar a 'safe_password'
app.config['SQLALCHEMY_DATABASE_URI'] = f'mysql+pymysql://{username}:{safe_password}@{hostname}/{dbname}'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# --- Modelo (Model) da Tabela 'Tarefa' ---
# Esta classe define a tabela 'tarefa' no nosso banco
class Tarefa(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    titulo = db.Column(db.String(100), nullable=False)
    descricao = db.Column(db.String(200), nullable=True)
    concluida = db.Column(db.Boolean, default=False)

    # Função helper para transformar nosso objeto Tarefa em um dicionário (JSON)
    def to_dict(self):
        return {
            'id': self.id,
            'titulo': self.titulo,
            'descricao': self.descricao,
            'concluida': self.concluida
        }

# --- Rotas da API (Os Endpoints CRUD) ---

# Rota [CREATE] - Criar uma nova tarefa
@app.route('/tarefas', methods=['POST'])
def criar_tarefa():
    dados = request.json 
    novo_titulo = dados.get('titulo')
    nova_descricao = dados.get('descricao')

    if not novo_titulo:
        return jsonify({'erro': 'Título é obrigatório'}), 400

    nova_tarefa = Tarefa(titulo=novo_titulo, descricao=nova_descricao)
    
    try:
        db.session.add(nova_tarefa)
        db.session.commit()
        return jsonify(nova_tarefa.to_dict()), 201 # 201 = Created
    except Exception as e:
        db.session.rollback()
        return jsonify({'erro': f'Não foi possível salvar a tarefa: {str(e)}'}), 500

# Rota [READ] - Listar todas as tarefas
@app.route('/tarefas', methods=['GET'])
def listar_tarefas():
    try:
        tarefas = Tarefa.query.all() 
        return jsonify([tarefa.to_dict() for tarefa in tarefas]), 200
    except Exception as e:
        return jsonify({'erro': f'Não foi possível listar as tarefas: {str(e)}'}), 500

# Rota [UPDATE] - Marcar como concluída (ou desmarcar)
@app.route('/tarefas/<int:id>', methods=['PUT'])
def atualizar_tarefa(id):
    try:
        tarefa = Tarefa.query.get(id) 
        if not tarefa:
            return jsonify({'erro': 'Tarefa não encontrada'}), 404
        
        dados = request.json
        if 'concluida' in dados:
            tarefa.concluida = bool(dados['concluida'])
        
        db.session.commit()
        return jsonify(tarefa.to_dict()), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'erro': f'Não foi possível atualizar a tarefa: {str(e)}'}), 500

# Rota [DELETE] - Deletar uma tarefa
@app.route('/tarefas/<int:id>', methods=['DELETE'])
def deletar_tarefa(id):
    try:
        tarefa = Tarefa.query.get(id) 
        if not tarefa:
            return jsonify({'erro': 'Tarefa não encontrada'}), 404
        
        db.session.delete(tarefa)
        db.session.commit()
        return jsonify({'mensagem': 'Tarefa deletada com sucesso'}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'erro': f'Não foi possível deletar a tarefa: {str(e)}'}), 500

# --- Inicialização ---
# Esta função cria as tabelas no banco de dados (se não existirem)
def criar_tabelas():
    with app.app_context():
        db.create_all()

if __name__ == '__main__':
    criar_tabelas() # Garante que as tabelas existam
    app.run(debug=True) # Roda o servidor em modo de desenvolvimento