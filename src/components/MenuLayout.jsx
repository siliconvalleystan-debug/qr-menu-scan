import Hero from './layouts/Hero';
import CategoryList from './layouts/CategoryList';
import MenuItems from './features/MenuItems';
import CartPanel from './features/CartPanel';

const MenuLayout = ({ 
  tableId, 
  confirmedItemsCount, 
  onScanClick, 
  onViewOrders, 
  onAddToCart, 
  cartItems, 
  cartTotal, 
  onCheckout 
}) => {
  return (
    <div id="menu-app">
      <Hero
        tableId={tableId}
        confirmedItemsCount={confirmedItemsCount}
        onScanClick={onScanClick}
        onViewOrders={onViewOrders}
      />
      <div className="menu-body">
        <CategoryList />
        <MenuItems onAddToCart={onAddToCart} />
        <CartPanel
          cartItems={cartItems}
          cartTotal={cartTotal}
          tableId={tableId}
          onCheckout={onCheckout}
        />
      </div>
    </div>
  );
};

export default MenuLayout;

