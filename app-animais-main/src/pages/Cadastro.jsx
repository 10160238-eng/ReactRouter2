import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
 
const API = 'http://localhost:3000/animais';
 
function Cadastro() {
 const [nome, setNome] = useState('');
 const [especie, setEspecie] = useState('');
 const [habitat, setHabitat] = useState('');
 const navigate = useNavigate(); // função de redirecionamento
 
 function salvar(e) {
  e.preventDefault();
  if (!nome.trim() || !especie.trim()) return;
 
  fetch(API, {
   method: 'POST',
   headers: { 'Content-Type': 'application/json' },
   body: JSON.stringify({ nome, especie, habitat }),
  })
   .then(res => res.json())
   .then(() => {
    navigate('/'); // volta para o catálogo após salvar
   });

    }
 
 return (
  <div>
   <Link to="/">← Cancelar</Link>
   <h1>Novo Animal</h1>
   <form onSubmit={salvar}>
    <input
     value={nome}
     onChange={e => setNome(e.target.value)}
     placeholder="Nome popular"
    />
    <input
     value={especie}
     onChange={e => setEspecie(e.target.value)}
     placeholder="Espécie (nome científico)"
    />
    <input
     value={habitat}
     onChange={e => setHabitat(e.target.value)}
     placeholder="Habitat"
    />
    <button type="submit">Salvar</button>
   </form>
  </div>
 );
}
 
export default Cadastro;
