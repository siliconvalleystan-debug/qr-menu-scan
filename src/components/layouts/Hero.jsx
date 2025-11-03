import { RESTAURANT_NAME, RESTAURANT_TAGLINE, RESTAURANT_ICON } from '../../constants/app';

const Hero = ({ 
  tableId, 
  confirmedItemsCount, 
  onScanClick, 
  onViewOrders 
}) => {
  return (
    <header className="hero">
      <div className="hero-content">
        <div className="hero-top">
          <div className="restaurant-meta">
            <div className="restaurant-icon" aria-hidden="true">
              {RESTAURANT_ICON}
            </div>
            <div>
              <h1 className="restaurant-name">{RESTAURANT_NAME}</h1>
              <p className="restaurant-tagline">{RESTAURANT_TAGLINE}</p>
            </div>
          </div>
          <div className="hero-actions">
            <button className="order-mode" type="button">
              <span className="order-mode-icon" aria-hidden="true">🏠</span>
              Dine-In Menu
              <span className="order-mode-caret" aria-hidden="true">▾</span>
            </button>
            <button className="view-orders" type="button" onClick={onViewOrders}>
              View Orders
              {confirmedItemsCount > 0 && (
                <span className="view-orders-badge" aria-label={`${confirmedItemsCount} items sent`}>
                  {confirmedItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
        <div className="hero-bottom">
          <div className="hero-bottom-actions">
            <button className="scan-button" type="button" onClick={onScanClick}>
              <span aria-hidden="true">📷</span>
              Scan To Order
            </button>
            <div className={`table-status${tableId ? ' table-status--active' : ''}`} role="status" aria-live="polite">
              <span className="table-status-label">Table:</span>
              <span className="table-status-value">{tableId ?? 'Not checked in'}</span>
            </div>
          </div>
          <p className="hero-note">
            Scan the QR code at your table to start ordering without waiting for a server.
          </p>
        </div>
      </div>
    </header>
  );
};

export default Hero;

