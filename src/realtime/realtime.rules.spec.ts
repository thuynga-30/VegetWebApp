import { getEvents } from './realtime.rules';

describe('getEvents', () => {
  it('đặt hàng: báo đơn hàng, giỏ hàng và tồn kho', () => {
    const events = getEvents({ method: 'POST', path: '/orders/checkout', userId: 5 });
    expect(events.map((e) => e.topic)).toEqual(['orders', 'stock', 'cart']);
  });

  it('người bán đổi trạng thái: báo đúng người mua của đơn', () => {
    const [orders] = getEvents({ method: 'PUT', path: '/orders/1/status', userId: 2, body: { buyer_id: 9 } });
    expect(orders.rooms).toContain('user:9');
    expect(orders.rooms).not.toContain('user:2');
  });

  it('request đọc dữ liệu không phát tín hiệu', () => {
    expect(getEvents({ method: 'GET', path: '/orders', userId: 5 })).toEqual([]);
  });
});
