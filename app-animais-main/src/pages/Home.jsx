import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
 
const API = 'http://localhost:3000/animais';
 
function Home() {
 const [animais, setAnimais] = useState([]);
 
 useEffect(() => {
  fetch(API)
   .then(res => res.json())
   .then(dados => setAnimais(dados));
 }, []);
 
 return (
  <div>
   <h1>Catálogo de Animais</h1>
   <Link to="/novo">+ Novo animal</Link>
   <ul>
    {animais.map(a => (
     <li key={a.id}>
      <Link to={`/animais/${a.id}`}>
       {a.nome} ({a.especie})
      </Link>
     </li>
    ))}
   </ul>
  </div>
 );
}
 
export default Home;
