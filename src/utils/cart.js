/**
 * Normalizes cart items to ensure data integrity
 */
export const normalizeCartItems = (items) => {
  if (!Array.isArray(items)) {
    return [];
  }

  return items
    .map((item) => ({
      name: String(item.name ?? ''),
      price: Number(item.price ?? 0),
      quantity: Number(item.quantity ?? 0) || 0,
    }))
    .filter((item) => item.name && item.price > 0 && item.quantity > 0);
};

/**
 * Normalizes order items for order history
 */
export const normalizeOrderItems = (items) => {
  if (!Array.isArray(items)) {
    return [];
  }

  return items
    .map((item) => ({
      name: String(item.name ?? ''),
      price: Number(item.price ?? 0),
      quantity: Number(item.quantity ?? 0) || 0,
    }))
    .filter((item) => item.name && item.quantity > 0);
};

/**
 * Calculates the total price of cart items
 */
export const calculateCartTotal = (items) => {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
};

/**
 * Adds or updates an item in the cart
 */
export const addItemToCart = (cart, itemToAdd) => {
  const existingIndex = cart.findIndex((cartItem) => cartItem.name === itemToAdd.name);

  if (existingIndex >= 0) {
    const updated = [...cart];
    updated[existingIndex] = {
      ...updated[existingIndex],
      quantity: updated[existingIndex].quantity + 1,
    };
    return updated;
  }

  return [
    ...cart,
    {
      name: itemToAdd.name,
      price: itemToAdd.price,
      quantity: 1,
    },
  ];
};

