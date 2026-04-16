import api from '@/lib/axios';

export const getProducts = async (limit = 10) => {
  const { data } = await api.get(`/products?limit=${limit}`);
  return data.data;
};

export const getCategories = async () => {
  const { data } = await api.get('/categories');
  return data.data;
};

export const getBrands = async () => {
  const { data } = await api.get('/brands');
  return data.data;
};

export const getProductById = async (id: string) => {
  const { data } = await api.get(`/products/${id}`);
  return data.data;
};
