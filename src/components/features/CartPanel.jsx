import { formatCurrency } from '../../utils/format';

const CartPanel = ({ cartItems, cartTotal, tableId, onCheckout }) => {
  return (
    <aside className="cart-panel" aria-label="Cart summary">
      <div className="cart-header">
        <h2 className="cart-title">Your Order</h2>
        <span className="cart-table-label">{tableId ?? 'Table not set'}</span>
      </div>
      <ul className="cart-items" aria-live="polite">
        {cartItems.length === 0 ? (
          <li className="cart-empty">No dishes yet. Tap "Add to Order" to get started.</li>
        ) : (
          cartItems.map((item) => (
            <li key={item.name} className="cart-item">
              <span>{item.name}</span>
              <span>
                <span className="cart-item-qty">×{item.quantity}</span>
                {formatCurrency(item.price * item.quantity)}
              </span>
            </li>
          ))
        )}
      </ul>
      <div className="cart-footer">
        <div className="cart-total">
          <span>Total</span>
          <span>{formatCurrency(cartTotal)}</span>
        </div>
        <button
          type="button"
          className="checkout-button"
          onClick={onCheckout}
          disabled={cartItems.length === 0}
        >
          Place Order
        </button>
      </div>
    </aside>
  );
};

export default CartPanel;

