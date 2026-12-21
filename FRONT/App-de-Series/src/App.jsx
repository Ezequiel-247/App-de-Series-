import { Routes, Route } from "react-router-dom";
import NavBar from './components/NavBar';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import Perfil from './components/Perfil';
import CrearPerfil from './components/CrearPerfil';
import Inicio from './components/Inicio';
import RutaProtegida from './components/RutaProtegida';
import NoEncontrado from './components/NoEncontrado';

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Requieren sesión iniciada */}
        <Route path="/perfil" element={<RutaProtegida><Perfil /></RutaProtegida>} /> {/* Lista de perfiles */}
        <Route path="/perfil/nuevo" element={<RutaProtegida><CrearPerfil /></RutaProtegida>} /> {/* Crear un nuevo perfil */}

        {/* Requiere sesión y un perfil elegido */}
        <Route path="/inicio" element={<RutaProtegida requierePerfil><Inicio /></RutaProtegida>} />

        <Route path="*" element={<NoEncontrado />} />
      </Routes>
    </>
  );
}

export default App;
