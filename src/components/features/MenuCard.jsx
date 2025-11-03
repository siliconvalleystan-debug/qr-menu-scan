import { formatCurrency } from '../../utils/format';

const MenuCard = ({ item, onAddToCart }) => {
  return (
    <article className="menu-card">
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
          onClick={() => onAddToCart(item)}
        >
          Add to Order
        </button>
      </div>
    </article>
  );
};

export default MenuCard;

