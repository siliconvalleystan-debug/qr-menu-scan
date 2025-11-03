import { useCallback, useEffect, useMemo, useState } from 'react';

const MENU_CATEGORIES = [
  'Signature Wok',
  'Seafood Specials',
  "Chef's Picks",
  'Fresh Greens',
  'Grilled Favorites',
  'Noodles & Rice',
  'Desserts',
  'Drinks & Tea',
];

const MENU_ITEMS = [
  {
    id: 'citrus-chili-chicken',
    name: 'Citrus Chili Chicken',
    price: 14,
    tag: 'Spicy',
    tagTone: 'spicy',
    icon: '🔥',
    description:
      'Wok-seared chicken with charred peppers, fresh orange zest, and roasted peanuts.',
    image:
      'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'garlic-butter-shrimp',
    name: 'Garlic Butter Shrimp',
    price: 18,
    tag: 'Seafood',
    icon: '🦐',
    description:
      'Wild shrimp tossed in a lemon garlic butter sauce with basil and blistered cherry tomatoes.',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'sesame-ginger-noodles',
    name: 'Sesame Ginger Noodles',
    price: 13,
    tag: 'Vegetarian',
    icon: '🥢',
    description:
      'Hand-pulled noodles tossed with bok choy, shiitake mushrooms, and toasted sesame.',
    image:
      'https://images.unsplash.com/photo-1604908177093-4e3bfb9d5ee5?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'smoked-mushroom-medley',
    name: 'Smoked Mushroom Medley',
    price: 16,
    tag: "Chef's Pick",
    icon: '🌿',
    description:
      'Charred portobello, oyster, and shiitake mushrooms finished with rosemary oil.',
    image:
      'https://images.unsplash.com/photo-1551189013-5f6c59870c94?auto=format&fit=crop&w=400&q=80',
  },
];

const LAST_TABLE_STORAGE_KEY = 'qrmenu-last-table';
const CART_STORAGE_PREFIX = 'qrmenu-cart-';
const ORDERS_STORAGE_PREFIX = 'qrmenu-orders-';
const CONVERSION_STORAGE_KEY = 'hungrytiger-conversion-shown';

const sanitizeTableKey = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const getCartStorageKey = (tableId) => `${CART_STORAGE_PREFIX}${sanitizeTableKey(tableId)}`;
const getOrdersStorageKey = (tableId) => `${ORDERS_STORAGE_PREFIX}${sanitizeTableKey(tableId)}`;

const generateTableLabel = () => `Table ${Math.floor(Math.random() * 18) + 1}`;

const formatCurrency = (value) => `$${value.toFixed(2)}`;

function App() {
  const [tableId, setTableId] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [orderHistory, setOrderHistory] = useState([]);
  const [isScanOpen, setIsScanOpen] = useState(false);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [confirmationData, setConfirmationData] = useState(null);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isConversionOpen, setIsConversionOpen] = useState(false);
  const [hasShownConversion, setHasShownConversion] = useState(false);
  const [shouldCueConversion, setShouldCueConversion] = useState(false);

  const cartTotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems],
  );

  const confirmedItemsCount = useMemo(
    () =>
      orderHistory.reduce(
        (total, order) =>
          total + (order.items ?? []).reduce((count, item) => count + (item.quantity ?? 0), 0),
        0,
      ),
    [orderHistory],
  );

  const ordersSubtitle = useMemo(() => {
    if (!confirmedItemsCount) {
      return 'See everything that has been sent to the kitchen for this table.';
    }

    return `We've sent ${confirmedItemsCount} item${confirmedItemsCount === 1 ? '' : 's'} to the kitchen for this table.`;
  }, [confirmedItemsCount]);

  const ensureTableAssignment = useCallback(() => {
    if (tableId) {
      return tableId;
    }

    let savedTable = null;

    try {
      savedTable = window.localStorage.getItem(LAST_TABLE_STORAGE_KEY);
    } catch (error) {
      console.error('Failed to read saved table', error);
    }

    if (!savedTable) {
      savedTable = generateTableLabel();
      try {
        window.localStorage.setItem(LAST_TABLE_STORAGE_KEY, savedTable);
      } catch (error) {
        console.error('Failed to persist table id', error);
      }
    }

    setTableId(savedTable);
    return savedTable;
  }, [tableId]);

  useEffect(() => {
    try {
      const savedTable = window.localStorage.getItem(LAST_TABLE_STORAGE_KEY);
      if (savedTable) {
        setTableId(savedTable);
      }

      const conversionShown = window.localStorage.getItem(CONVERSION_STORAGE_KEY);
      if (conversionShown === 'true') {
        setHasShownConversion(true);
      }
    } catch (error) {
      console.error('Failed to restore saved state', error);
    }
  }, []);

  const loadCartFromStorage = useCallback(() => {
    if (!tableId) {
      setCartItems([]);
      return;
    }

    const storageKey = getCartStorageKey(tableId);

    try {
      const storedCart = window.localStorage.getItem(storageKey);
      if (!storedCart) {
        setCartItems([]);
        return;
      }

      const parsedCart = JSON.parse(storedCart);
      if (Array.isArray(parsedCart)) {
        const normalised = parsedCart
          .map((item) => ({
            name: String(item.name ?? ''),
            price: Number(item.price ?? 0),
            quantity: Number(item.quantity ?? 0) || 0,
          }))
          .filter((item) => item.name && item.price > 0 && item.quantity > 0);
        setCartItems(normalised);
      } else {
        setCartItems([]);
      }
    } catch (error) {
      console.error('Failed to load cart', error);
      setCartItems([]);
    }
  }, [tableId]);

  const loadOrdersFromStorage = useCallback(() => {
    if (!tableId) {
      setOrderHistory([]);
      return;
    }

    const storageKey = getOrdersStorageKey(tableId);

    try {
      const storedOrders = window.localStorage.getItem(storageKey);
      if (!storedOrders) {
        setOrderHistory([]);
        return;
      }

      const parsedOrders = JSON.parse(storedOrders);
      if (Array.isArray(parsedOrders)) {
        const normalised = parsedOrders
          .map((order) => ({
            sequence: Number(order.sequence ?? 0),
            total: Number(order.total ?? 0),
            placedAt: order.placedAt ?? new Date().toISOString(),
            items: Array.isArray(order.items)
              ? order.items
                  .map((item) => ({
                    name: String(item.name ?? ''),
                    price: Number(item.price ?? 0),
                    quantity: Number(item.quantity ?? 0) || 0,
                  }))
                  .filter((item) => item.name && item.quantity > 0)
              : [],
          }))
          .filter((order) => order.items.length > 0);

        setOrderHistory(normalised);
      } else {
        setOrderHistory([]);
      }
    } catch (error) {
      console.error('Failed to load order history', error);
      setOrderHistory([]);
    }
  }, [tableId]);

  useEffect(() => {
    loadCartFromStorage();
    loadOrdersFromStorage();
  }, [loadCartFromStorage, loadOrdersFromStorage]);

  useEffect(() => {
    const handleStorage = (event) => {
      if (!event.key || !tableId) {
        return;
      }

      const cartStorageKey = getCartStorageKey(tableId);
      const orderStorageKey = getOrdersStorageKey(tableId);

      if (event.key === cartStorageKey) {
        loadCartFromStorage();
      }

      if (event.key === orderStorageKey) {
        loadOrdersFromStorage();
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [tableId, loadCartFromStorage, loadOrdersFromStorage]);

  useEffect(() => {
    if (!tableId) {
      return;
    }

    try {
      window.localStorage.setItem(LAST_TABLE_STORAGE_KEY, tableId);
    } catch (error) {
      console.error('Failed to persist table id', error);
    }
  }, [tableId]);

  useEffect(() => {
    if (!tableId) {
      return;
    }

    const storageKey = getCartStorageKey(tableId);

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(cartItems));
    } catch (error) {
      console.error('Failed to persist cart', error);
    }
  }, [cartItems, tableId]);

  useEffect(() => {
    if (!tableId) {
      return;
    }

    const storageKey = getOrdersStorageKey(tableId);

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(orderHistory));
    } catch (error) {
      console.error('Failed to persist order history', error);
    }
  }, [orderHistory, tableId]);

  useEffect(() => {
    if (!isConfirmationOpen && shouldCueConversion) {
      setIsConversionOpen(true);
      setShouldCueConversion(false);
    }
  }, [isConfirmationOpen, shouldCueConversion]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') {
        return;
      }

      if (isScanOpen) {
        setIsScanOpen(false);
      }

      if (isConfirmationOpen) {
        setIsConfirmationOpen(false);
      }

      if (isOrdersOpen) {
        setIsOrdersOpen(false);
      }

      if (isConversionOpen) {
        setIsConversionOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isScanOpen, isConfirmationOpen, isOrdersOpen, isConversionOpen]);

  const handleOpenScan = () => {
    ensureTableAssignment();
    setIsScanOpen(true);
  };

  const handleCloseScan = () => {
    setIsScanOpen(false);
  };

  const handleAddToCart = (item) => {
    if (!tableId) {
      handleOpenScan();
      return;
    }

    setCartItems((previous) => {
      const existingIndex = previous.findIndex((cartItem) => cartItem.name === item.name);

      if (existingIndex >= 0) {
        const updated = [...previous];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }

      return [
        ...previous,
        {
          name: item.name,
          price: item.price,
          quantity: 1,
        },
      ];
    });
  };

  const addOrderToHistory = useCallback((orderItems, total) => {
    setOrderHistory((previous) => {
      const highestSequence = previous.reduce(
        (maxSequence, order) => Math.max(maxSequence, Number(order.sequence ?? 0)),
        0,
      );

      const normalisedItems = orderItems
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
        items: normalisedItems,
      };

      if (!hasShownConversion && previous.length === 0) {
        setHasShownConversion(true);
        setShouldCueConversion(true);
        try {
          window.localStorage.setItem(CONVERSION_STORAGE_KEY, 'true');
        } catch (error) {
          console.error('Failed to persist conversion prompt state', error);
        }
      }

      return [...previous, orderRecord];
    });
  }, [hasShownConversion]);

  const handleCheckout = () => {
    if (!tableId || cartItems.length === 0) {
      return;
    }

    const snapshot = cartItems.map((item) => ({ ...item }));
    const total = snapshot.reduce((acc, item) => acc + item.price * item.quantity, 0);

    addOrderToHistory(snapshot, total);
    setConfirmationData({ items: snapshot, total });
    setIsConfirmationOpen(true);
    setCartItems([]);
  };

  const handleCloseConfirmation = () => {
    setIsConfirmationOpen(false);
  };

  const handleOpenOrders = () => {
    if (!tableId) {
      handleOpenScan();
      return;
    }

    loadOrdersFromStorage();
    setIsOrdersOpen(true);
  };

  const handleCloseOrders = () => {
    setIsOrdersOpen(false);
  };

  const handleCloseConversion = () => {
    setIsConversionOpen(false);
    setShouldCueConversion(false);
  };

  const handleCreateAccount = () => {
    window.open('https://hungrytiger.com/signup', '_blank', 'noopener');
    handleCloseConversion();
  };

  const renderedOrders = useMemo(
    () => [...orderHistory].sort((a, b) => (b.sequence ?? 0) - (a.sequence ?? 0)),
    [orderHistory],
  );

  return (
    <div className="page">
      <div id="menu-app">
        <header className="hero">
          <div className="hero-content">
            <div className="hero-top">
              <div className="restaurant-meta">
                <div className="restaurant-icon" aria-hidden="true">
                  🍽️
                </div>
                <div>
                  <h1 className="restaurant-name">Westside Kitchen</h1>
                  <p className="restaurant-tagline">
                    Farm-to-table comfort dishes with a bright, modern twist.
                  </p>
                </div>
              </div>
              <div className="hero-actions">
                <button className="order-mode" type="button">
                  <span className="order-mode-icon" aria-hidden="true">
                    🏠
                  </span>
                  Dine-In Menu
                  <span className="order-mode-caret" aria-hidden="true">
                    ▾
                  </span>
                </button>
                <button className="view-orders" type="button" onClick={handleOpenOrders}>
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
                <button className="scan-button" type="button" onClick={handleOpenScan}>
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
        <div className="menu-body">
          <nav className="category-list" aria-label="Menu categories">
            {MENU_CATEGORIES.map((category, index) => (
              <button
                key={category}
                type="button"
                className={`category${index === 0 ? ' active' : ''}`}
              >
                {category}
              </button>
            ))}
          </nav>
          <section className="menu-items" aria-label="Menu items">
            {MENU_ITEMS.map((item) => (
              <article key={item.id} className="menu-card">
                <img src={item.image} alt={item.name} loading="lazy" />
                <div className="menu-card-body">
                  <div className="menu-card-header">
                    <h2 className="menu-card-title">{item.name}</h2>
                    <span className="menu-card-icon" aria-hidden="true">
                      {item.icon}
                    </span>
                  </div>
                  <p className="menu-card-desc">{item.description}</p>
                  <div className="menu-card-meta">
                    <span className="menu-card-price">From {formatCurrency(item.price)}</span>
                    <span className="menu-card-tag">{item.tag}</span>
                  </div>
                  <button
                    type="button"
                    className="add-to-cart"
                    onClick={() => handleAddToCart(item)}
                  >
                    Add to Order
                  </button>
                </div>
              </article>
            ))}
          </section>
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
                onClick={handleCheckout}
                disabled={cartItems.length === 0}
              >
                Place Order
              </button>
            </div>
          </aside>
        </div>
      </div>

      <div
        className={`scan-overlay${isScanOpen ? ' visible' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="scan-modal-title"
        hidden={!isScanOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            handleCloseScan();
          }
        }}
      >
        <div className="scan-modal">
          <h2 id="scan-modal-title">Scan This QR Code</h2>
          <p className="scan-modal-text">
            Point your camera at the code to open the digital menu on your phone.
          </p>
          {tableId && (
            <div className="scan-modal-table">
              <span className="scan-modal-label">Checked in as</span>
              <span className="scan-table-number">{tableId}</span>
            </div>
          )}
          <img
            src="https://media.idownloadblog.com/wp-content/uploads/2022/04/Photo-mode-iPhone-Camera-QR.jpg"
            alt="Phone scanning a QR code"
          />
          <button type="button" className="close-scan" onClick={handleCloseScan}>
            Close
          </button>
        </div>
      </div>

      <div
        className={`confirmation-overlay${isConfirmationOpen ? ' visible' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirmation-title"
        hidden={!isConfirmationOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            handleCloseConfirmation();
          }
        }}
      >
        <div className="confirmation-card">
          <div className="confirmation-header">
            <span className="confirmation-icon" aria-hidden="true">
              ✅
            </span>
            <div>
              <h2 id="confirmation-title" className="confirmation-title">
                Order Confirmed
              </h2>
              <p id="confirmation-subtitle" className="confirmation-subtitle">
                We&apos;re sending this to the kitchen right now.
              </p>
            </div>
          </div>
          {tableId && (
            <div className="confirmation-table">Serving {tableId}</div>
          )}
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
          <button type="button" className="confirmation-close" onClick={handleCloseConfirmation}>
            Confirm
          </button>
        </div>
      </div>

      <div
        className={`orders-overlay${isOrdersOpen ? ' visible' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="orders-title"
        hidden={!isOrdersOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            handleCloseOrders();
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
              onClick={handleCloseOrders}
            >
              ✕
            </button>
          </div>
          <p id="orders-subtitle" className="orders-subtitle">
            {ordersSubtitle}
          </p>
          {tableId && (
            <div className="orders-table">Serving {tableId}</div>
          )}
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
                    {order.placedAt
                      ? new Date(order.placedAt).toLocaleString([], {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                      : 'Placed just now'}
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

      <div
        className={`conversion-overlay${isConversionOpen ? ' visible' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="conversion-title"
        hidden={!isConversionOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            handleCloseConversion();
          }
        }}
      >
        <div className="conversion-card">
          <span className="conversion-emoji" aria-hidden="true">
            🎉
          </span>
          <h2 id="conversion-title" className="conversion-title">
            Great job! Your order is on the way.
          </h2>
          <p className="conversion-subtitle">
            Create a HungryTiger account now and enjoy ৳600 bonus credits for your next visit!
          </p>
          <div className="conversion-actions">
            <button type="button" className="conversion-primary" onClick={handleCreateAccount}>
              Create Account
            </button>
            <button type="button" className="conversion-secondary" onClick={handleCloseConversion}>
              Maybe Later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
