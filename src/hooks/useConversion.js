import { useState, useEffect, useCallback } from 'react';
import { safeGetItem, safeSetItem } from '../utils/storage';
import { CONVERSION_STORAGE_KEY } from '../constants/storage';

/**
 * Custom hook for managing conversion prompt state
 */
export const useConversion = () => {
  const [isConversionOpen, setIsConversionOpen] = useState(false);
  const [hasShownConversion, setHasShownConversion] = useState(false);
  const [shouldCueConversion, setShouldCueConversion] = useState(false);

  // Load conversion state from storage
  useEffect(() => {
    const conversionShown = safeGetItem(CONVERSION_STORAGE_KEY);
    if (conversionShown === 'true') {
      setHasShownConversion(true);
    }
  }, []);

  // Show conversion when cued
  useEffect(() => {
    if (shouldCueConversion) {
      setIsConversionOpen(true);
      setShouldCueConversion(false);
    }
  }, [shouldCueConversion]);

  const handleCloseConversion = useCallback(() => {
    setIsConversionOpen(false);
    setShouldCueConversion(false);
  }, []);

  const markConversionShown = useCallback(() => {
    setHasShownConversion(true);
    safeSetItem(CONVERSION_STORAGE_KEY, 'true');
  }, []);

  const cueConversion = useCallback(() => {
    setShouldCueConversion(true);
  }, []);

  return {
    isConversionOpen,
    hasShownConversion,
    setIsConversionOpen,
    handleCloseConversion,
    markConversionShown,
    cueConversion,
  };
};

