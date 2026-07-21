import { Routes, Route } from 'react-router-dom';
import Personagens from './pages/Personagens';
import Localizacoes from './pages/Localizacoes';
import Episodios from './pages/Episodios';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Personagens />} />
        <Route path="/personagens" element={<Personagens />} />
        <Route path="/localizacoes" element={<Localizacoes />} />
        <Route path="/episodios" element={<Episodios />} />
      </Routes>
    </>
  )
}

export default App