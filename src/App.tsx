import { Routes, Route } from 'react-router-dom';
import Personagens from './pages/Personagens';
import Localizacoes from './pages/Localizacoes';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Personagens />} />
        <Route path="/personagens" element={<Personagens />} />
        <Route path="/localizacoes" element={<Localizacoes />} />
      </Routes>
    </>
  )
}

export default App