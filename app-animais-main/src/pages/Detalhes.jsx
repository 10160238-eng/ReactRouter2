// src/pages/Detalhes.jsx — versão com editar e remover
import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
 
const API = 'http://localhost:3000/animais';
 
function Detalhes() {
 const { id } = useParams();
 const navigate = useNavigate();
 const [animal, setAnimal] = useState(null);
 const [editando, setEditando] = useState(false); // NOVO: alterna entre leitura e edição
 
 // Campos do formulário de edição
 const [nome, setNome] = useState('');
 const [especie, setEspecie] = useState('');
 const [habitat, setHabitat] = useState('');
 
 useEffect(() => {
  fetch(`${API}/${id}`)
   .then(res => res.json())
   .then(dados => {
    setAnimal(dados);
    setNome(dados.nome);
    setEspecie(dados.especie);
    setHabitat(dados.habitat);
   });
 }, [id]);
 
 // NOVO — PATCH: salva as alterações
 function salvarEdicao(e) {
  e.preventDefault();
  fetch(`${API}/${id}`, {
   method: 'PATCH',
   headers: { 'Content-Type': 'application/json' },
   body: JSON.stringify({ nome, especie, habitat }),
  })
   .then(res => res.json())
   .then(atualizado => {
    setAnimal(atualizado);
    setEditando(false);
   });
 }
 
 // NOVO — DELETE: remove e volta para a Home
 function remover() {
  const confirmar = window.confirm(`Remover ${animal.nome} do catálogo?`);
  if (!confirmar) return;
 
  fetch(`${API}/${id}`, { method: 'DELETE' })
   .then(() => {
    navigate('/'); // volta para a lista após remover
   });
 }
 
 if (!animal) return <p>Carregando...</p>;
 
 // NOVO — modo edição: mostra o formulário
 if (editando) {
  return (
   <div>
    <h1>Editar animal</h1>
    <form onSubmit={salvarEdicao}>
     <input value={nome} onChange={e => setNome(e.target.value)} placeholder="Nome popular" />
     <input value={especie} onChange={e => setEspecie(e.target.value)} placeholder="Espécie" />
     <input value={habitat} onChange={e => setHabitat(e.target.value)} placeholder="Habitat" />
     <button type="submit">Salvar</button>
     <button type="button" onClick={() => setEditando(false)}>Cancelar</button>
    </form>
   </div>
  );
 }
 
 // Modo leitura (igual à aula anterior, com dois botões novos)
 return (
  <div>
   <Link to="/">← Voltar para o catálogo</Link>
   <h1>{animal.nome}</h1>
   <p>Espécie: <em>{animal.especie}</em></p>
   <p>Habitat: {animal.habitat}</p>
   <button onClick={() => setEditando(true)}>Editar</button>
   <button onClick={remover}>Remover</button>
  </div>
 );
}
 
export default Detalhes;
 