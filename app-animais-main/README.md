# App Animais

Catálogo de animais construído com React, Vite e React Router.

## Funcionalidades

- Listar animais (nome e espécie)
- Visualizar detalhes de um animal (espécie e habitat)
- Cadastrar um novo animal

## Rotas

| Rota             | Descrição                         |
| ---------------- | --------------------------------- |
| `/`              | Catálogo de animais               |
| `/animais/:id`   | Detalhes de um animal             |
| `/novo`          | Formulário de cadastro            |

## API

O front-end consome uma API JSON disponível em `http://localhost:3000/animais` com os seguintes endpoints:

| Método | Endpoint             | Descrição               |
| ------ | -------------------- | ----------------------- |
| GET    | `/animais`           | Lista todos os animais  |
| GET    | `/animais/:id`       | Busca um animal por id  |
| POST   | `/animais`           | Cria um novo animal     |

### Estrutura de um animal

```json
{
  "id": 1,
  "nome": "Onça-pintada",
  "especie": "Panthera onca",
  "habitat": "Florestas tropicais"
}
```

## Requisitos

- Node.js (18+)
- Servidor da API rodando em `http://localhost:3000` (ex.: `json-server`)

## Instalação

```bash
npm install
```

## Executando

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```
