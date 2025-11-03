import { MENU_ITEMS } from '../../constants/menu';
import MenuCard from './MenuCard';

const MenuItems = ({ onAddToCart }) => {
  return (
    <section className="menu-items" aria-label="Menu items">
      {MENU_ITEMS.map((item) => (
        <MenuCard key={item.id} item={item} onAddToCart={onAddToCart} />
      ))}
    </section>
  );
};

export default MenuItems;

