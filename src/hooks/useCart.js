import { useState, useEffect, useCallback, useMemo } from 'react';
import { normalizeCartItems, calculateCartTotal, addItemToCart } from '../utils/cart';
import { safeGetItem, safeSetItem, safeParseJSON, getCartStorageKey } from '../utils/storage';
import { CART_STORAGE_PREFIX } from '../constants/storage';

/**
 * Custom hook for managing cart state and persistence
 */
export const useCart = (tableId) => {
  const [cartItems, setCartItems] = useState([]);

  // Load cart from storage when tableId changes
  useEffect(() => {
    if (!tableId) {
      setCartItems([]);
      return;
    }

    const storageKey = getCartStorageKey(tableId, CART_STORAGE_PREFIX);
    const storedCart = safeGetItem(storageKey);

    if (!storedCart) {
      setCartItems([]);
      return;
    }

    const parsedCart = safeParseJSON(storedCart, null);
    const normalized = Array.isArray(parsedCart) ? normalizeCartItems(parsedCart) : [];
    setCartItems(normalized);
  }, [tableId]);

  // Persist cart to storage when cartItems or tableId changes
  useEffect(() => {
    if (!tableId) {
      return;
    }

    const storageKey = getCartStorageKey(tableId, CART_STORAGE_PREFIX);
    safeSetItem(storageKey, JSON.stringify(cartItems));
  }, [cartItems, tableId]);

  // Listen for storage changes (multi-tab sync)
  useEffect(() => {
    if (!tableId) {
      return;
    }

    const storageKey = getCartStorageKey(tableId, CART_STORAGE_PREFIX);

    const handleStorage = (event) => {
      if (!event.key || event.key !== storageKey) {
        return;
      }

      const storedCart = safeGetItem(storageKey);
      if (!storedCart) {
        setCartItems([]);
        return;
      }

      const parsedCart = safeParseJSON(storedCart, null);
      const normalized = Array.isArray(parsedCart) ? normalizeCartItems(parsedCart) : [];
      setCartItems(normalized);
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [tableId]);

  const cartTotal = useMemo(() => calculateCartTotal(cartItems), [cartItems]);

  const handleAddToCart = useCallback((item) => {
    setCartItems((previous) => addItemToCart(previous, item));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  return {
    cartItems,
    cartTotal,
    handleAddToCart,
    clearCart,
    setCartItems,
  };
};

