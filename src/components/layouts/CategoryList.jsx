import { MENU_CATEGORIES } from '../../constants/menu';

const CategoryList = () => {
  return (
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
  );
};

export default CategoryList;

