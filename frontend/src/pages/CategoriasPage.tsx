import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCategorias, createCategoria, deleteCategoria } from '../services/api';

export default function CategoriasPage() {
  const [nuevoNombre, setNuevoNombre] = useState('');
  const queryClient = useQueryClient();

  // 1. Obtener la lista de categorías
  const { data: categorias, isLoading, isError } = useQuery({
    queryKey: ['categorias'],
    queryFn: getCategorias,
  });

  // 2. Mutación para Crear
  const createMutation = useMutation({
    mutationFn: createCategoria,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categorias'] });
      setNuevoNombre(''); // Limpiar input
    },
  });

  // 3. Mutación para Eliminar
  const deleteMutation = useMutation({
    mutationFn: deleteCategoria,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categorias'] });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevoNombre.trim()) return alert("El nombre no puede estar vacío");
    createMutation.mutate(nuevoNombre);
  };

  const handleEliminar = (id: number) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta categoría?')) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) return <div className="p-10 text-center text-indigo-600 font-bold">Cargando categorías...</div>;
  if (isError) return <div className="p-10 text-center text-red-500 font-bold">Error al conectar con el backend</div>;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
        <h1 className="text-3xl font-extrabold text-gray-800 mb-8 flex items-center gap-3">
          <span className="bg-indigo-600 text-white p-2 rounded-lg text-sm">CRUD</span>
          Gestión de Categorías
        </h1>

        {/* Formulario de Creación */}
        <form onSubmit={handleSubmit} className="mb-10 flex gap-3">
          <input
            type="text"
            value={nuevoNombre}
            onChange={(e) => setNuevoNombre(e.target.value)}
            placeholder="Ej: Lácteos, Limpieza..."
            className="flex-1 border-2 border-gray-200 p-3 rounded-xl focus:border-indigo-500 focus:outline-none transition-all text-black"
          />
          <button
            type="submit"
            disabled={createMutation.isPending}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 active:scale-95 transition-all disabled:opacity-50"
          >
            {createMutation.isPending ? 'Agregando...' : 'Agregar'}
          </button>
        </form>

        {/* Listado de Categorías */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Lista Actual</h2>
          {categorias?.length === 0 ? (
            <p className="text-gray-500 italic">No hay categorías registradas aún.</p>
          ) : (
            categorias?.map((cat: any) => (
              <div 
                key={cat.id} 
                className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition-shadow group"
              >
                <div>
                  <span className="text-xs font-mono text-indigo-400 block">#ID {cat.id}</span>
                  <span className="text-lg font-semibold text-gray-700">{cat.nombre}</span>
                </div>
                <button
                  onClick={() => handleEliminar(cat.id)}
                  className="bg-transparent text-gray-300 hover:bg-red-50 hover:text-red-600 p-2 rounded-lg transition-colors"
                  title="Eliminar categoría"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}