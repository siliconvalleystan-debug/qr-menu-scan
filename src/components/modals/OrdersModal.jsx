import { formatCurrency, formatDateTime } from '../../utils/format';

const OrdersModal = ({ isOpen, onClose, renderedOrders, tableId, ordersSubtitle }) => {
  return (
    <div
      className={`orders-overlay${isOpen ? ' visible' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="orders-title"
      hidden={!isOpen}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="orders-card">
        <div className="orders-header">
          <h2 id="orders-title">Order History</h2>
          <button
            type="button"
            className="orders-close"
            aria-label="Close order history"
            onClick={onClose}
          >
            ✕
          </button>
        </div>
        <p id="orders-subtitle" className="orders-subtitle">
          {ordersSubtitle}
        </p>
        {tableId && <div className="orders-table">Serving {tableId}</div>}
        {renderedOrders.length === 0 ? (
          <p className="orders-empty">Nothing has been sent yet. Place an order to see it here.</p>
        ) : (
          <ul className="orders-list" aria-live="polite">
            {renderedOrders.map((order) => (
              <li key={order.sequence} className="orders-item">
                <div className="orders-item-header">
                  <span>Order #{order.sequence}</span>
                  <span>{formatCurrency(order.total ?? 0)}</span>
                </div>
                <div className="orders-item-meta">
                  {formatDateTime(order.placedAt)}
                </div>
                <ul className="orders-item-list">
                  {(order.items ?? []).map((item) => (
                    <li key={item.name}>
                      <span>{item.name}</span>
                      <span>×{item.quantity}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default OrdersModal;

