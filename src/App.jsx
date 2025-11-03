import { useState, useCallback, useMemo } from 'react';
import { useTable } from './hooks/useTable';
import { useCart } from './hooks/useCart';
import { useOrders } from './hooks/useOrders';
import { useConversion } from './hooks/useConversion';
import { useModals } from './hooks/useModals';
import MenuLayout from './components/MenuLayout';
import ScanModal from './components/modals/ScanModal';
import ConfirmationModal from './components/modals/ConfirmationModal';
import OrdersModal from './components/modals/OrdersModal';
import ConversionModal from './components/modals/ConversionModal';
import './styles/main.css';

function App() {
  const { tableId, ensureTableAssignment } = useTable();
  const { cartItems, cartTotal, handleAddToCart, clearCart } = useCart(tableId);
  const { confirmedItemsCount, renderedOrders, addOrder } = useOrders(tableId);
  const { 
    isConversionOpen, 
    hasShownConversion, 
    setIsConversionOpen, 
    handleCloseConversion, 
    markConversionShown, 
    cueConversion 
  } = useConversion();

  const [isScanOpen, setIsScanOpen] = useState(false);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [confirmationData, setConfirmationData] = useState(null);

  useModals({
    scan: { isOpen: isScanOpen, onClose: () => setIsScanOpen(false) },
    confirmation: { isOpen: isConfirmationOpen, onClose: () => setIsConfirmationOpen(false) },
    orders: { isOpen: isOrdersOpen, onClose: () => setIsOrdersOpen(false) },
    conversion: { isOpen: isConversionOpen, onClose: handleCloseConversion }
  });

  const ordersSubtitle = useMemo(() => {
    if (!confirmedItemsCount) {
      return 'See everything that has been sent to the kitchen for this table.';
    }
    return `We've sent ${confirmedItemsCount} item${confirmedItemsCount === 1 ? '' : 's'} to the kitchen for this table.`;
  }, [confirmedItemsCount]);

  const handleOpenScan = () => {
    ensureTableAssignment();
    setIsScanOpen(true);
  };

  const handleCloseScan = () => {
    setIsScanOpen(false);
  };

  const handleAddItemToCart = (item) => {
    if (!tableId) {
      handleOpenScan();
      return;
    }
    handleAddToCart(item);
  };

  const handleCheckout = () => {
    if (!tableId || cartItems.length === 0) {
      return;
    }

    const snapshot = cartItems.map((item) => ({ ...item }));
    const total = snapshot.reduce((acc, item) => acc + item.price * item.quantity, 0);

    addOrder(snapshot, total);
    setConfirmationData({ items: snapshot, total });
    setIsConfirmationOpen(true);
    clearCart();

    // Handle first order conversion prompt
    if (!hasShownConversion) {
      markConversionShown();
      cueConversion();
    }
  };

  const handleCloseConfirmation = () => {
    setIsConfirmationOpen(false);
  };

  const handleOpenOrders = () => {
    if (!tableId) {
      handleOpenScan();
      return;
    }
    setIsOrdersOpen(true);
  };

  const handleCloseOrders = () => {
    setIsOrdersOpen(false);
  };

  return (
    <div className="page">
      <MenuLayout
        tableId={tableId}
        confirmedItemsCount={confirmedItemsCount}
        onScanClick={handleOpenScan}
        onViewOrders={handleOpenOrders}
        onAddToCart={handleAddItemToCart}
        cartItems={cartItems}
        cartTotal={cartTotal}
        onCheckout={handleCheckout}
      />

      <ScanModal isOpen={isScanOpen} onClose={handleCloseScan} tableId={tableId} />
      <ConfirmationModal 
        isOpen={isConfirmationOpen} 
        onClose={handleCloseConfirmation} 
        confirmationData={confirmationData}
        tableId={tableId}
      />
      <OrdersModal 
        isOpen={isOrdersOpen} 
        onClose={handleCloseOrders} 
        renderedOrders={renderedOrders}
        tableId={tableId}
        ordersSubtitle={ordersSubtitle}
      />
      <ConversionModal 
        isOpen={isConversionOpen} 
        onClose={handleCloseConversion}
        onCreateAccount={handleCloseConversion}
      />
    </div>
  );
}

export default App;
