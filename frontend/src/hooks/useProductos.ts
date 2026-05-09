import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getProducts, deleteProduct } from "../api/product.service";
import type { IProduct } from "../types/IProduct";

export const useProductos = () => {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(0);
  const LIMIT = 5;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productoToEdit, setProductoToEdit] = useState<IProduct | undefined>(undefined);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [productIdToDelete, setProductIdToDelete] = useState<number | null>(null);
  const [mensajeExito, setMensajeExito] = useState<string | null>(null);

  const { data: productosData, isLoading, isError } = useQuery({
    queryKey: ["productos", page],
    queryFn: () => getProducts(page * LIMIT, LIMIT),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["productos"] });
      setMensajeExito("Producto eliminado correctamente");
      setTimeout(() => setMensajeExito(null), 3000);
    },
  });

  const handleOpenModal = (producto?: IProduct) => {
    setProductoToEdit(producto);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setProductoToEdit(undefined);
  };

  const handleDelete = (id: number) => {
    setProductIdToDelete(id);
    setIsDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    if (productIdToDelete !== null) {
      deleteMutation.mutate(productIdToDelete);
      setIsDeleteConfirmOpen(false);
      setProductIdToDelete(null);
    }
  };

  const totalItems = productosData?.total || 0;
  const totalPages = Math.ceil(totalItems / LIMIT);

  return {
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
  };
};