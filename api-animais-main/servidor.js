// api-animais/servidor.js (código pronto — apenas copie)
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json()); // permite ler JSON enviado pelo React
 
let animais = [
 { id: 1, nome: 'Onça-pintada', especie: 'Panthera onca', habitat: 'Mata Atlântica' },
 { id: 2, nome: 'Tucano', especie: 'Ramphastos toco', habitat: 'Cerrado' },
 { id: 3, nome: 'Boto-cor-de-rosa', especie: 'Inia geoffrensis', habitat: 'Rio Amazonas' },
];
let proximoId = 4;
 
// GET /animais — lista todos
app.get('/animais', (req, res) => {
 res.json(animais);
});
 
// GET /animais/:id — um animal específico
app.get('/animais/:id', (req, res) => {
 const animal = animais.find(a => a.id === Number(req.params.id));
 if (!animal) return res.status(404).json({ erro: 'Animal não encontrado' });
 res.json(animal);
});
 
// POST /animais — cadastra um novo animal
app.post('/animais', (req, res) => {
 const novo = { id: proximoId++, ...req.body };
 animais.push(novo);
 res.status(201).json(novo);
});
 // api-animais/servidor.js — adicionar após a rota POST
 
// PATCH /animais/:id — atualiza um animal existente
app.patch('/animais/:id', (req, res) => {
 const id = Number(req.params.id);
 const existe = animais.some(a => a.id === id);
 if (!existe) return res.status(404).json({ erro: 'Animal não encontrado' });
 
 animais = animais.map(a => a.id === id ? { ...a, ...req.body } : a);
 res.json(animais.find(a => a.id === id));
});
// api-animais/servidor.js — adicionar após a rota PATCH
 
// DELETE /animais/:id — remove um animal
app.delete('/animais/:id', (req, res) => {
 const id = Number(req.params.id);
 animais = animais.filter(a => a.id !== id);
 res.status(204).send();
});
app.listen(3000, () => console.log('API no ar: http://localhost:3000/animais'));
