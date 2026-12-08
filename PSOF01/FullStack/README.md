# Cadastro de Produtos

Aplicação full stack para cadastrar, listar, atualizar e excluir produtos.

## Tecnologias

- HTML, CSS e JavaScript
- Node.js com Express
- MySQL

## Como executar

Com o MySQL em execução e o arquivo `.env` configurado, rode na pasta do projeto:

```bash
npm install
node server.js
```

A API fica disponível em `http://localhost:3000/api/produtos`.

## Rotas da API

| Método | Rota | Descrição | Sucesso |
|---|---|---|---|
| GET | `/api/produtos` | Lista todos os produtos | 200 |
| GET | `/api/produtos/:id` | Busca um produto pelo ID | 200 |
| POST | `/api/produtos` | Cadastra um produto | 201 |
| PUT | `/api/produtos/:id` | Atualiza um produto | 200 |
| DELETE | `/api/produtos/:id` | Exclui um produto | 200 |

## Testes no Insomnia

### Listar produtos

`GET /api/produtos`

![Listagem de produtos](imagens/listar.jpeg)

### Buscar por ID

`GET /api/produtos/6`

![Busca do produto 6](imagens/buscar-por-id.jpeg)

### Cadastrar produto

`POST /api/produtos`

```json
{
  "nome": "Mouse Pad",
  "descricao": "Mouse de Poron",
  "preco": 299.90
}
```

![Cadastro de produto](imagens/criar.jpeg)

### Atualizar produto

`PUT /api/produtos/6`

```json
{
  "nome": "Teclado",
  "descricao": "Teclado USB",
  "preco": "99.90"
}
```

![Atualização do produto 6](imagens/atualizar.jpeg)

### Excluir produto

`DELETE /api/produtos/7`

![Exclusão do produto 7](imagens/excluir.jpeg)
