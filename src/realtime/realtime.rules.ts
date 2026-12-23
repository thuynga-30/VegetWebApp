// Quy tắc: request nào làm thay đổi dữ liệu gì, và cần báo cho ai.

export type Topic = 'orders' | 'cart' | 'stock' | 'approvals' | 'farms';

export interface RealtimeEvent {
  topic: Topic;
  // Danh sách phòng nhận tín hiệu; 'all' nghĩa là mọi kết nối
  rooms: string[] | 'all';
}

export interface RequestInfo {
  method: string;
  path: string;
  userId?: number;
  body?: any; // dữ liệu mà API trả về
}

export function getEvents({ method, path, userId, body }: RequestInfo): RealtimeEvent[] {
  // VNPay trả kết quả bằng GET nên phải xét riêng
  if (method === 'GET') {
    if (path === '/payment/vnpay/return' && body?.success) {
      return [{ topic: 'orders', rooms: ['role:buyer', 'role:seller', 'role:admin'] }];
    }
    return [];
  }

  const events: RealtimeEvent[] = [];
  const startsWith = (prefix: string) => path === prefix || path.startsWith(prefix + '/');

  if (startsWith('/orders')) {
    // Người bán hoặc admin đổi trạng thái: người mua lấy từ đơn hàng trả về
    const buyerId = body?.buyer_id ?? userId;
    events.push({ topic: 'orders', rooms: [`user:${buyerId}`, 'role:seller', 'role:admin'] });
    events.push({ topic: 'stock', rooms: 'all' });
    if (path === '/orders/checkout') {
      events.push({ topic: 'cart', rooms: [`user:${userId}`] });
    }
  } else if (startsWith('/cart')) {
    events.push({ topic: 'cart', rooms: [`user:${userId}`] });
  } else if (
    startsWith('/approval') ||
    startsWith('/batches') ||
    startsWith('/admin/batches') ||
    startsWith('/cultivation-logs')
  ) {
    events.push({ topic: 'approvals', rooms: ['role:admin', 'role:seller'] });
    events.push({ topic: 'stock', rooms: 'all' });
  } else if (startsWith('/seller/farms') || startsWith('/admin/farms')) {
    events.push({ topic: 'farms', rooms: ['role:admin', 'role:seller'] });
    events.push({ topic: 'stock', rooms: 'all' });
    // Xóa trang trại kéo theo xóa hoặc sửa đơn hàng
    if (method === 'DELETE') {
      events.push({ topic: 'orders', rooms: ['role:buyer', 'role:seller', 'role:admin'] });
    }
  } else if (startsWith('/seller/products') || startsWith('/admin/products')) {
    events.push({ topic: 'stock', rooms: 'all' });
  }

  return events;
}
