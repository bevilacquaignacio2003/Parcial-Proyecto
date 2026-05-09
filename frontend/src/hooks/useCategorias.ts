import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCategories, deleteCategory } from "../api/categories.service";
import type { ICategorie } from "../types/ICategorie";

export const useCategorias = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [categoriaToEdit, setCategoriaToEdit] = useState<ICategorie | undefined>(undefined);

  const { data: categorias, isLoading, isError } = useQuery({
    queryKey: ["categorias"],
    queryFn: () => getCategories(),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteCategory(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categorias"] });
    },
  });

  const handleOpenModal = (cat?: ICategorie) => {
    setCategoriaToEdit(cat);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCategoriaToEdit(undefined);
  };

  return {
    categorias,
    isLoading,
    isError,
    isModalOpen,
    categoriaToEdit,
    handleOpenModal,
    handleCloseModal,
    handleDelete: (id: number) => deleteMutation.mutate(id),
    deleteMutation
  };
};