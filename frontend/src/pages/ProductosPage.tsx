import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getProductos, createProducto, updateProducto, deleteProducto, getCategorias } from '../services/api';

export default function ProductosPage() {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProducto, setSelectedProducto] = useState<any>(null);

  // Estados del formulario
  const [form, setForm] = useState({ nombre: '', precio: 0, categoria_id: '' });

  const { data: productos } = useQuery({ queryKey: ['productos'], queryFn: getProductos });
  const { data: categorias } = useQuery({ queryKey: ['categorias'], queryFn: getCategorias });

  // Mutación para Crear o Editar
  const mutation = useMutation({
    mutationFn: (data: any) => selectedProducto ? updateProducto({ id: selectedProducto.id, ...data }) : createProducto(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['productos'] });
      closeModal();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteProducto,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['productos'] }),
  });

  const openModal = (producto: any = null) => {
    if (producto) {
      setSelectedProducto(producto);
      setForm({ nombre: producto.nombre, precio: producto.precio, categoria_id: producto.categoria_id });
    } else {
      setSelectedProducto(null);
      setForm({ nombre: '', precio: 0, categoria_id: '' });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Gestión de Productos</h1>
        <button 
          onClick={() => openModal()}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          + Nuevo Producto
        </button>
      </div>

      {/* Tabla */}
      <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left text-black">Nombre</th>
            <th className="p-3 text-left text-black">Precio</th>
            <th className="p-3 text-left text-black">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos?.map((p: any) => (
            <tr key={p.id} className="border-t">
              <td className="p-3 text-black">{p.nombre}</td>
              <td className="p-3 text-black">${p.precio}</td>
              <td className="p-3 flex gap-2">
                <button onClick={() => openModal(p)} className="text-blue-600 hover:underline">Editar</button>
                <button onClick={() => deleteMutation.mutate(p.id)} className="text-red-600 hover:underline">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* MODAL (Requisito del parcial) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl">
            <h2 className="text-xl font-bold mb-4 text-black">{selectedProducto ? 'Editar Producto' : 'Nuevo Producto'}</h2>
            <div className="space-y-4">
              <input 
                className="w-full border p-2 rounded text-black" 
                placeholder="Nombre" 
                value={form.nombre}
                onChange={(e) => setForm({...form, nombre: e.target.value})}
              />
              <input 
                type="number" 
                className="w-full border p-2 rounded text-black" 
                placeholder="Precio" 
                value={form.precio}
                onChange={(e) => setForm({...form, precio: Number(e.target.value)})}
              />
              <select 
                className="w-full border p-2 rounded text-black"
                value={form.categoria_id}
                onChange={(e) => setForm({...form, categoria_id: e.target.value})}
              >
                <option value="">Seleccionar Categoría</option>
                {categorias?.map((c: any) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
              </select>
              <div className="flex justify-end gap-2 mt-6">
                <button onClick={closeModal} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancelar</button>
                <button 
                  onClick={() => mutation.mutate(form)}
                  className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                >
                  {selectedProducto ? 'Guardar Cambios' : 'Crear'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}