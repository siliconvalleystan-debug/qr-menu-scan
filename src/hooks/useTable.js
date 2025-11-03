import { useState, useEffect, useCallback } from 'react';
import { generateTableLabel } from '../utils/format';
import { safeGetItem, safeSetItem } from '../utils/storage';
import { LAST_TABLE_STORAGE_KEY } from '../constants/storage';

/**
 * Custom hook for managing table assignment
 */
export const useTable = () => {
  const [tableId, setTableId] = useState(null);

  // Load table ID from storage on mount
  useEffect(() => {
    const savedTable = safeGetItem(LAST_TABLE_STORAGE_KEY);
    if (savedTable) {
      setTableId(savedTable);
    }
  }, []);

  // Persist table ID changes to storage
  useEffect(() => {
    if (!tableId) {
      return;
    }
    safeSetItem(LAST_TABLE_STORAGE_KEY, tableId);
  }, [tableId]);

  /**
   * Ensures a table is assigned, generating one if needed
   */
  const ensureTableAssignment = useCallback(() => {
    if (tableId) {
      return tableId;
    }

    let savedTable = safeGetItem(LAST_TABLE_STORAGE_KEY);

    if (!savedTable) {
      savedTable = generateTableLabel();
      safeSetItem(LAST_TABLE_STORAGE_KEY, savedTable);
    }

    setTableId(savedTable);
    return savedTable;
  }, [tableId]);

  return {
    tableId,
    setTableId,
    ensureTableAssignment,
  };
};

