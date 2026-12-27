import { apiClient } from './client';
import type { CartResponse, CartShippingPreview } from '@/types';

/**
 * Spese di consegna del carrello calcolate dal server (stessa logica del
 * checkout): minimo raggruppato o per classe, costi fissi, merce già ordinata
 * per la stessa data.
 */
export async function getCartShipping(supplierId: string, deliveryDate?: string): Promise<CartShippingPreview> {
  const { data } = await apiClient.get<CartShippingPreview>('/cart/shipping', {
    params: deliveryDate ? { supplierId, deliveryDate } : { supplierId },
  });
  return data;
}

export async function getCart(supplierId?: string): Promise<CartResponse> {
  const { data } = await apiClient.get<CartResponse>('/cart', {
    params: supplierId ? { supplierId } : undefined,
  });
  return data;
}

export async function updateCartItem(
  productId: string,
  supplierId: string,
  quantity: number
): Promise<void> {
  await apiClient.post('/cart/items', { productId, supplierId, quantity });
}

export async function removeCartItem(productId: string, supplierId: string): Promise<void> {
  await apiClient.post('/cart/items', { productId, supplierId, quantity: 0 });
}

export async function clearCart(supplierId: string): Promise<void> {
  await apiClient.delete('/cart', { params: { supplierId } });
}
