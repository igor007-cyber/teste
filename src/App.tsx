import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './screens/Home/Home'
import Login from './screens/Login/Login'
import Cadastro from './screens/Cadastro/Cadastro'
import Dashboard from './screens/Deashboard/Dashboard'
import Viagens from './screens/Viagens/Viagens'
import ViagemDetalhes from './screens/Viagens/ViagemDetalhes'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/viagens" element={<Viagens />} />
        <Route path="/viagens/:id" element={<ViagemDetalhes />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
