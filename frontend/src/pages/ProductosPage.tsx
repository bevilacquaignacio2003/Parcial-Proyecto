import { useNavigate } from "react-router-dom";
import { useProductos } from "../hooks/useProductos";
import { ModalProductos } from "../components/modals/ModalProductos/ModalProductos";
import { ConfirmDeleteModal } from "../components/modals/ConfirmDeleteModal/ConfirmDeleteModal";

export const ProductosPage = () => {
  const navigate = useNavigate();
  const {
    productosData,
    isLoading,
    isError,
    page,
    setPage,
    isModalOpen,
    productoToEdit,
    isDeleteConfirmOpen,
    setIsDeleteConfirmOpen,
    mensajeExito,
    handleOpenModal,
    handleCloseModal,
    handleDelete,
    handleConfirmDelete,
    deleteMutation,
    totalPages,
    totalItems
  } = useProductos();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Productos</h1>
          <p className="text-gray-500 text-sm mt-1">Gestiona el catálogo de tu tienda</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm"
        >
          + Añadir Producto
        </button>
      </div>

      {isLoading && <div className="text-center py-10 text-gray-500">Cargando productos...</div>}
      {isError && <div className="text-center py-10 text-red-500 bg-red-50 rounded-lg">Error al cargar los datos.</div>}

      {productosData && productosData.data.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50/50">
                <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase">ID</th>
                <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Nombre</th>
                <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Precio</th>
                <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {productosData.data.map((prod) => (
                <tr key={prod.id} className="hover:bg-indigo-50/50 transition-colors">
                  <td className="py-3 px-4 text-sm text-gray-500">#{prod.id}</td>
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{prod.nombre}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">${prod.precio}</td>
                  <td className="py-3 px-4 text-sm text-right">
                    <button onClick={() => navigate(`/productos/${prod.id}`)} className="text-green-600 mr-4">Ver</button>
                    <button onClick={() => handleOpenModal(prod)} className="text-blue-600 mr-4">Editar</button>
                    <button onClick={() => handleDelete(prod.id)} className="text-red-500">Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
            <span className="text-sm text-gray-600">Página {page + 1} de {totalPages}</span>
            <div className="flex gap-2">
              <button
                onClick={() => setPage((old) => Math.max(old - 1, 0))}
                disabled={page === 0}
                className="px-4 py-2 border rounded-lg disabled:opacity-50"
              >
                Anterior
              </button>
              <button
                onClick={() => setPage((old) => old + 1)}
                disabled={page + 1 >= totalPages}
                className="px-4 py-2 border rounded-lg disabled:opacity-50"
              >
                Siguiente
              </button>
            </div>
          </div>
        </div>
      )}

      <ModalProductos isOpen={isModalOpen} onClose={handleCloseModal} productoToEdit={productoToEdit} />

      <ConfirmDeleteModal
        isOpen={isDeleteConfirmOpen}
        title="Eliminar producto"
        message="¿Estás seguro?"
        onConfirm={handleConfirmDelete}
        onCancel={() => setIsDeleteConfirmOpen(false)}
        isLoading={deleteMutation.isPending}
      />

      {mensajeExito && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg">
          {mensajeExito}
        </div>
      )}
    </div>
  );
};