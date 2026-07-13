import { describe, expect, it, vi } from 'vitest';
import { buildOrderPayload, submitOrderToZad } from './orderService.js';
import { api } from './hooks.js';

describe('order submission flow', () => {
  it('submits a successful order and caches it', async () => {
    const apiClient = {
      createOrder: vi.fn().mockResolvedValue({
        data: {
          id: 'ord-1001',
          items: [{ id: 1, qty: 2, note: 'extra sauce' }],
        },
      }),
    };
    const storage = { setItem: vi.fn() };

    const result = await submitOrderToZad({
      apiClient,
      items: [{ id: 1, qty: 2, note: 'extra sauce' }],
      orderType: 'delivery',
      customer: { name: 'Nora', phone: '0123456789', phoneCode: '+20', address: 'Cairo' },
      address: 'Cairo',
      paymentMethod: { key: 'cash', label: 'Cash' },
      storage,
    });

    expect(apiClient.createOrder).toHaveBeenCalledTimes(1);
    expect(result.orderId).toBe('ord-1001');
    expect(storage.setItem).toHaveBeenCalled();
  });

  it('fails when the API request throws', async () => {
    const apiClient = {
      createOrder: vi.fn().mockRejectedValue(new Error('network error')),
    };

    await expect(
      submitOrderToZad({
        apiClient,
        items: [{ id: 1, qty: 1 }],
        orderType: 'pickup',
      })
    ).rejects.toThrow('network error');
  });

  it('rejects empty carts', async () => {
    const apiClient = { createOrder: vi.fn() };

    await expect(
      submitOrderToZad({ apiClient, items: [], orderType: 'delivery' })
    ).rejects.toThrow('Cart is empty');
  });

  it('omits invalid customer data from the payload', () => {
    const payload = buildOrderPayload({
      items: [{ id: 1, qty: 1 }],
      orderType: 'delivery',
      customer: { name: '   ', phone: '', phoneCode: '', address: '   ' },
    });

    expect(payload.customer_name).toBeUndefined();
    expect(payload.customer_phone).toBeUndefined();
    expect(payload.customer_phone_code).toBeUndefined();
    expect(payload.delivery_address).toBeUndefined();
  });

  it('builds the expected payload shape', () => {
    const payload = buildOrderPayload({
      items: [{ id: 10, qty: 2, note: 'no onions', variationId: 20, modifierOptionIds: [1, 2] }],
      orderType: 'pickup',
      customer: { name: 'Alaa', phone: '01000000000', phoneCode: '+20' },
      paymentMethod: { key: 'cash', label: 'Cash' },
      table: { id: 3 },
    });

    expect(payload).toMatchObject({
      order_type: 'pickup',
      items: [{ menu_item_id: 10, qty: 2, note: 'no onions', menu_item_variation_id: 20, modifier_option_ids: [1, 2] }],
      payment_method: 'cash',
      payment_method_label: 'Cash',
      customer_name: 'Alaa',
      customer_phone: '01000000000',
      customer_phone_code: '+20',
    });
  });

  it('exposes the api service methods', () => {
    expect(typeof api.createOrder).toBe('function');
  });
});
