import api from '@/lib/axios';

export const getCart = async () => {
  const { data } = await api.get('/cart');
  return data;
};

export const addToCart = async (productId: string) => {
  const { data } = await api.post('/cart', { productId });
  return data;
};

export const updateCartItem = async (productId: string, count: number) => {
  const { data } = await api.put(`/cart/${productId}`, { count });
  return data;
};

export const removeCartItem = async (productId: string) => {
  const { data } = await api.delete(`/cart/${productId}`);
  return data;
};

export const clearCart = async () => {
  const { data } = await api.delete('/cart');
  return data;
};
