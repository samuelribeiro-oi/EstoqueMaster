# EstoqueMaster

Sistema de controle de estoque

## Funcionalidades

- Cadastrar produtos
- Listar produtos
- Atualizar produtos
- Excluir produtos
- Registrar entrada de produtos
- Registrar saída de produtos
- Consultar produtos com estoque baixo
- Armazenar produtos em arquivo JSON
- Gerar IDs curtos e únicos para os produtos

## Tecnologias

- Node.js
- JavaScript
- Express
- Prompt Sync
- FS Promises
- JSON

## Estrutura do projeto

```text
EstoqueMaster/
├── data/
│   └── produtos.json
├── node_modules/
├── routes/
│   ├── index.js
│   └── produtos.js
├── services/
│   └── estoque.js
├── index.js
├── menu.js
├── package-lock.json
├── package.json
└── README.md
```

## Instalação

Instale as dependências:

```bash
npm install
```

## Execução

Iniciar a API:

```bash
npm run dev
```

Iniciar o menu pelo terminal:

```bash
npm run menu
```

## Rotas da API

| Método | Rota | Descrição |
|---|---|---|
| GET | / | Página inicial |
| GET | /api/produtos | Listar produtos |
| POST | /api/produtos | Cadastrar produto |
| PUT | /api/produtos/:id | Atualizar produto |
| DELETE | /api/produtos/:id | Excluir produto |
| POST | /api/produtos/:id/entrada | Registrar entrada |
| POST | /api/produtos/:id/saida | Registrar saída |
| GET | /api/estoque-baixo | Consultar estoque baixo |

## Exemplo de cadastro

Método: POST

Rota:

`/api/produtos`

JSON:

```json
{
    "nome": "Teclado",
    "preco": 150,
    "quantidade": 20
}
```

## Armazenamento

Os dados dos produtos são armazenados no arquivo:

`data/produtos.json`

## Desenvolvedores

Samuel Ribeiro, Carlos Renan.
