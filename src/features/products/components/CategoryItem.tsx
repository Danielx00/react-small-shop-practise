import type { Category } from '../../../types/Category/category.types';

interface Props {
  category: Category;
  isActive: boolean;
  onChange: (category: Category) => void;
}

const CategoryItem = ({ category, isActive, onChange }: Props) => (
  <li className="mb-1">
    <button
      type="button"
      aria-pressed={isActive}
      onClick={() => onChange(category)}
      className={`group w-full text-left p-3 text-sm font-semibold rounded-lg cursor-pointer transition hover:bg-active-bg hover:text-active-text ${
        isActive ? 'bg-active-bg text-active-text' : 'text-content'
      }`}
    >
      <span className="flex items-center justify-between">
        <span className="transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-1.5">
          {category.text}
        </span>
        {category.count != null && <span>{category.count}</span>}
      </span>
    </button>
  </li>
);

export default CategoryItem;
