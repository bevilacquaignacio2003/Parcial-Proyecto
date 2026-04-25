import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import CategoriasPage from './pages/CategoriasPage';
import ProductosPage from './pages/ProductosPage';
import IngredientesPage from './pages/IngredientesPage'; // Importar la nueva página

function App() {
  return (
    <BrowserRouter>
      <nav className="bg-slate-900 p-4 text-white flex justify-center gap-6 shadow-md mb-8">
        <Link to="/" className="hover:text-blue-300 transition font-medium">Categorías</Link>
        <Link to="/ingredientes" className="hover:text-green-300 transition font-medium">Ingredientes</Link>
        <Link to="/productos" className="hover:text-yellow-300 transition font-medium">Productos</Link>
      </nav>

      <div className="container mx-auto">
        <Routes>
          <Route path="/" element={<CategoriasPage />} />
          <Route path="/ingredientes" element={<IngredientesPage />} />
          <Route path="/productos" element={<ProductosPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;