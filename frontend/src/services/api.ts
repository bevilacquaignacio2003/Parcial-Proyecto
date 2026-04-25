import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
});

export const getCategorias = async () => {
    const response = await api.get('/categorias/');
    return response.data;
};

export const createCategoria = async (nombre: string) => {
    const response = await api.post('/categorias/', { nombre });
    return response.data;
};

export const deleteCategoria = async (id: number) => {
    const response = await api.delete(`/categorias/${id}`);
    return response.data;
};

export const getIngredientes = async () => {
    const response = await api.get('/ingredientes/');
    return response.data;
};

export const createIngrediente = async (nombre: string) => {
    const response = await api.post('/ingredientes/', { nombre });
    return response.data;
};

export const getProductos = async () => {
    const response = await api.get('/productos/');
    return response.data;
};

export const createProducto = async (producto: any) => {
    const response = await api.post('/productos/', producto);
    return response.data;
};

export const updateProducto = async ({ id, ...data }: any) => {
    const response = await api.put(`/productos/${id}`, data);
    return response.data;
};

export const deleteProducto = async (id: number) => {
    const response = await api.delete(`/productos/${id}`);
    return response.data;
};

export default api;