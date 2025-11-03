/**
 * Normalizes order history data
 */
export const normalizeOrders = (orders) => {
  if (!Array.isArray(orders)) {
    return [];
  }

  return orders
    .map((order) => ({
      sequence: Number(order.sequence ?? 0),
      total: Number(order.total ?? 0),
      placedAt: order.placedAt ?? new Date().toISOString(),
      items: Array.isArray(order.items)
        ? order.items
            .map((item) => ({
              name: String(item.name ?? ''),
              price: Number(item.price ?? 0),
              quantity: Number(item.quantity ?? 0) || 0,
            }))
            .filter((item) => item.name && item.quantity > 0)
        : [],
    }))
    .filter((order) => order.items.length > 0);
};

/**
 * Creates a new order from cart items
 */
export const createOrder = (items, lastSequence = 0) => {
  const highestSequence = Math.max(0, lastSequence);

  return {
    sequence: highestSequence + 1,
    total: items.reduce((acc, item) => acc + item.price * item.quantity, 0),
    placedAt: new Date().toISOString(),
    items: items.map((item) => ({ ...item })),
  };
};

/**
 * Calculates total confirmed items across all orders
 */
export const calculateConfirmedItemsCount = (orders) => {
  return orders.reduce(
    (total, order) =>
      total + (order.items ?? []).reduce((count, item) => count + (item.quantity ?? 0), 0),
    0,
  );
};

/**
 * Sorts orders by sequence (newest first)
 */
export const sortOrdersBySequence = (orders) => {
  return [...orders].sort((a, b) => (b.sequence ?? 0) - (a.sequence ?? 0));
};

/**
 * Gets the highest sequence number from orders
 */
export const getHighestSequence = (orders) => {
  return orders.reduce(
    (maxSequence, order) => Math.max(maxSequence, Number(order.sequence ?? 0)),
    0,
  );
};

