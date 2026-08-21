import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Detalhes from './pages/Detalhes';
import Cadastro from './pages/Cadastro';
import NaoEncontrado from './pages/NaoEncontrado'; // NOVO
 
function App() {
 return (
  <BrowserRouter>
   <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/animais/:id" element={<Detalhes />} />
    <Route path="/novo" element={<Cadastro />} />
    {/* NOVO: coringa — captura qualquer URL que não bateu com nenhuma rota acima */}
    <Route path="*" element={<NaoEncontrado />} />
   </Routes>
  </BrowserRouter>
 );
}
 
export default App;
 