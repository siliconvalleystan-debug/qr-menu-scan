/**
 * Formats a number as currency
 */
export const formatCurrency = (value) => `$${value.toFixed(2)}`;

/**
 * Formats a date as a localized string
 */
export const formatDateTime = (dateString) => {
  if (!dateString) return 'Placed just now';
  
  return new Date(dateString).toLocaleString([], {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Generates a random table label
 */
export const generateTableLabel = () => `Table ${Math.floor(Math.random() * 18) + 1}`;

