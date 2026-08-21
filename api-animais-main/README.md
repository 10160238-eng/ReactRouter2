# API Animais

API REST simples em Node.js com Express para cadastrar e listar animais.

## Pré-requisitos

- [Node.js](https://nodejs.org/) (v16 ou superior)

## Instalação

```bash
npm install
```

## Execução

```bash
node servidor.js
```

A API fica disponível em `http://localhost:3000`.

## Endpoints

| Método | Rota             | Descrição                  |
| ------ | ---------------- | -------------------------- |
| GET    | `/animais`       | Lista todos os animais     |
| GET    | `/animais/:id`   | Retorna um animal por ID   |
| POST   | `/animais`       | Cadastra um novo animal    |

### Exemplos

**Listar animais**

```bash
curl http://localhost:3000/animais
```

**Buscar por ID**

```bash
curl http://localhost:3000/animais/1
```

**Cadastrar animal**

```bash
curl -X POST http://localhost:3000/animais \
  -H "Content-Type: application/json" \
  -d '{"nome": "Arara-azul", "especie": "Anodorhynchus hyacinthinus", "habitat": "Pantanal"}'
```

## Estrutura do animal

```json
{
  "id": 1,
  "nome": "Onça-pintada",
  "especie": "Panthera onca",
  "habitat": "Mata Atlântica"
}
```

> Os dados são armazenados em memória e resetam ao reiniciar o servidor.
