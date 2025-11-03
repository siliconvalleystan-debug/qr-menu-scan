/**
 * Sanitizes a table ID to be used as a storage key
 */
export const sanitizeTableKey = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/**
 * Generates cart storage key for a given table
 */
export const getCartStorageKey = (tableId, prefix) => `${prefix}${sanitizeTableKey(tableId)}`;

/**
 * Generates orders storage key for a given table
 */
export const getOrdersStorageKey = (tableId, prefix) => `${prefix}${sanitizeTableKey(tableId)}`;

/**
 * Safely reads from localStorage with error handling
 */
export const safeGetItem = (key, fallback = null) => {
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    console.error(`Failed to read from localStorage key: ${key}`, error);
    return fallback;
  }
};

/**
 * Safely writes to localStorage with error handling
 */
export const safeSetItem = (key, value) => {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch (error) {
    console.error(`Failed to write to localStorage key: ${key}`, error);
    return false;
  }
};

/**
 * Safely parses JSON with error handling
 */
export const safeParseJSON = (value, fallback = null) => {
  try {
    return JSON.parse(value);
  } catch (error) {
    console.error('Failed to parse JSON', error);
    return fallback;
  }
};

