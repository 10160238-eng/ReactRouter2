import { Link } from 'react-router-dom';
 
function NaoEncontrado() {
 return (
  <div>
   <h1>404</h1>
   <p>Ops! Esta página não existe no Catálogo de Animais.</p>
   <Link to="/">← Voltar para o catálogo</Link>
  </div>
 );
}
 
export default NaoEncontrado;
 