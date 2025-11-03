import { useState, useEffect, useCallback, useMemo } from 'react';
import { normalizeOrders, calculateConfirmedItemsCount, sortOrdersBySequence } from '../utils/orders';
import { safeGetItem, safeSetItem, safeParseJSON, getOrdersStorageKey } from '../utils/storage';
import { ORDERS_STORAGE_PREFIX } from '../constants/storage';

/**
 * Custom hook for managing order history
 */
export const useOrders = (tableId) => {
  const [orderHistory, setOrderHistory] = useState([]);

  // Load orders from storage when tableId changes
  useEffect(() => {
    if (!tableId) {
      setOrderHistory([]);
      return;
    }

    const storageKey = getOrdersStorageKey(tableId, ORDERS_STORAGE_PREFIX);
    const storedOrders = safeGetItem(storageKey);

    if (!storedOrders) {
      setOrderHistory([]);
      return;
    }

    const parsedOrders = safeParseJSON(storedOrders, null);
    const normalized = Array.isArray(parsedOrders) ? normalizeOrders(parsedOrders) : [];
    setOrderHistory(normalized);
  }, [tableId]);

  // Persist orders to storage when orderHistory or tableId changes
  useEffect(() => {
    if (!tableId) {
      return;
    }

    const storageKey = getOrdersStorageKey(tableId, ORDERS_STORAGE_PREFIX);
    safeSetItem(storageKey, JSON.stringify(orderHistory));
  }, [orderHistory, tableId]);

  // Listen for storage changes (multi-tab sync)
  useEffect(() => {
    if (!tableId) {
      return;
    }

    const storageKey = getOrdersStorageKey(tableId, ORDERS_STORAGE_PREFIX);

    const handleStorage = (event) => {
      if (!event.key || event.key !== storageKey) {
        return;
      }

      const storedOrders = safeGetItem(storageKey);
      if (!storedOrders) {
        setOrderHistory([]);
        return;
      }

      const parsedOrders = safeParseJSON(storedOrders, null);
      const normalized = Array.isArray(parsedOrders) ? normalizeOrders(parsedOrders) : [];
      setOrderHistory(normalized);
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [tableId]);

  const confirmedItemsCount = useMemo(() => calculateConfirmedItemsCount(orderHistory), [orderHistory]);

  const renderedOrders = useMemo(() => sortOrdersBySequence(orderHistory), [orderHistory]);

  const addOrder = useCallback((orderItems, total) => {
    setOrderHistory((previous) => {
      const highestSequence = previous.reduce(
        (maxSequence, order) => Math.max(maxSequence, Number(order.sequence ?? 0)),
        0,
      );

      const normalizedItems = orderItems
        .map((item) => ({
          name: String(item.name ?? ''),
          price: Number(item.price ?? 0),
          quantity: Number(item.quantity ?? 0) || 0,
        }))
        .filter((item) => item.name && item.quantity > 0);

      const orderRecord = {
        sequence: highestSequence + 1,
        total: Number(total ?? 0),
        placedAt: new Date().toISOString(),
        items: normalizedItems,
      };

      return [...previous, orderRecord];
    });
  }, []);

  return {
    orderHistory,
    confirmedItemsCount,
    renderedOrders,
    addOrder,
  };
};

