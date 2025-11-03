import { useEffect } from 'react';

/**
 * Custom hook for managing modal states and keyboard handling
 */
export const useModals = (modals) => {
  // Handle Escape key to close modals
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') {
        return;
      }

      // Close any open modal
      Object.values(modals).forEach((modal) => {
        if (modal.isOpen && modal.onClose) {
          modal.onClose();
        }
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modals]);

  return {};
};

