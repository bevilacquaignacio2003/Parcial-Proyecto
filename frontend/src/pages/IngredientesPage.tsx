import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getIngredientes, createIngrediente } from '../services/api';

export default function IngredientesPage() {
  const [nombre, setNombre] = useState('');
  const queryClient = useQueryClient();

  const { data: ingredientes } = useQuery({ 
    queryKey: ['ingredientes'], 
    queryFn: getIngredientes 
  });

  const mutation = useMutation({
    // IMPORTANTE: Aseguramos que pase el string directamente
    mutationFn: (name: string) => createIngrediente(name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ingredientes'] });
      setNombre('');
    },
    onError: (err) => {
      console.error("Error detallado:", err);
      alert("Error al guardar. Mirá la terminal de Python.");
    }
  });

  const btnAgregar = () => {
    if (nombre.trim() === "") return;
    mutation.mutate(nombre);
  };

  return (
    <div className="p-8 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-black">Ingredientes</h1>
      <div className="flex gap-2 mb-6">
        <input 
          className="border p-2 rounded flex-1 text-black"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Nombre del ingrediente"
        />
        <button 
          onClick={btnAgregar}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Agregar
        </button>
      </div>

      <ul className="space-y-2">
        {ingredientes?.map((ing: any) => (
          <li key={ing.id} className="p-2 bg-gray-100 rounded text-black flex justify-between">
            {ing.nombre} <span className="text-gray-400">#{ing.id}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}