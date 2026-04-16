import api from '@/lib/axios';

export const createCashOrder = async (cartId: string, shippingAddress: any) => {
  const { data } = await api.post(`/orders/${cartId}`, { shippingAddress });
  return data;
};

export const checkoutSession = async (cartId: string, shippingAddress: any) => {
  const origin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';
  const { data } = await api.post(`/orders/checkout-session/${cartId}?url=${origin}`, { shippingAddress });
  return data;
};

export const getUserOrders = async (userId: string) => {
  const { data } = await api.get(`/orders/user/${userId}`);
  return data;
};
