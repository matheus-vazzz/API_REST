ESTRUTURA DA API

A API trabalha com um array de filmes contendo os seguintes campos:

id → identificador único
titulo → nome do filme
diretor → diretor do filme
ano → ano de lançamento
genero → categoria do filme
nota → avaliação (0 a 10)

ENDPOINTS
🔹 GET - Buscar filme por ID
GET /api/filmes/:id
Retorna um único filme.
Erro:
404 → Filme não encontrado

🔹 GET - Filtrar por gênero
GET /api/filmes?genero=Drama

➕ POST - Criar novo filme
POST /api/filmes
Body:
{
  "titulo": "Avatar",
  "diretor": "James Cameron",
  "ano": 2009,
  "genero": "Ficcao",
  "nota": 8.7
}
Respostas:
201 → Criado com sucesso
400 → Erro de validação

✏️ PUT - Atualizar filme completo
PUT /api/filmes/:id
👉 Substitui todos os dados do filme

🧩 PATCH - Atualização parcial
PATCH /api/filmes/:id
👉 Atualiza apenas os campos enviados
Exemplo:
{
  "nota": 9.9
}

❌ DELETE - Remover filme
DELETE /api/filmes/:id
Respostas:
204 → Removido com sucesso (sem conteúdo)
404 → Filme não encontrado
⚠️ Validações implementadas

A API valida:
Título obrigatório
Diretor obrigatório
Ano deve ser número válido
Gênero obrigatório
Nota deve estar entre 0 e 10

📦 Status Codes utilizados
200 OK → Sucesso
201 Created → Recurso criado
204 No Content → Exclusão sem retorno
400 Bad Request → Dados inválidos
404 Not Found → Recurso não encontrado

🧪 Testes
Os testes foram realizados utilizando o Postman.
A collection com todos os endpoints está incluída no repositório.