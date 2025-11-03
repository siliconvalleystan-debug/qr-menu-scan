import { formatCurrency } from '../../utils/format';

const ConfirmationModal = ({ isOpen, onClose, confirmationData, tableId }) => {
  return (
    <div
      className={`confirmation-overlay${isOpen ? ' visible' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirmation-title"
      hidden={!isOpen}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="confirmation-card">
        <div className="confirmation-header">
          <span className="confirmation-icon" aria-hidden="true">✅</span>
          <div>
            <h2 id="confirmation-title" className="confirmation-title">
              Order Confirmed
            </h2>
            <p id="confirmation-subtitle" className="confirmation-subtitle">
              We&apos;re sending this to the kitchen right now.
            </p>
          </div>
        </div>
        {tableId && <div className="confirmation-table">Serving {tableId}</div>}
        <ul className="confirmation-items" aria-live="polite">
          {confirmationData?.items?.map((item) => (
            <li key={item.name} className="confirmation-item">
              <span>{item.name}</span>
              <span>
                <span className="confirmation-item-qty">×{item.quantity}</span>
                {formatCurrency(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <div className="confirmation-total">
          <span>Total</span>
          <span>{formatCurrency(confirmationData?.total ?? 0)}</span>
        </div>
        <p className="confirmation-message">
          Your order is on its way to the kitchen. Thanks for dining with us!
        </p>
        <button type="button" className="confirmation-close" onClick={onClose}>
          Confirm
        </button>
      </div>
    </div>
  );
};

export default ConfirmationModal;

