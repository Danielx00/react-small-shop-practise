import Chip from '../../../components/common/Chip/Chip';
import type { Category } from '../../../types/Category/category.types';

interface Props {
  chips: Category[];
  value: string;
  onChange: (chip: Category) => void;
  'aria-label'?: string;
  className?: string;
}

const Chips = ({ chips, value, onChange, 'aria-label': ariaLabel, className }: Props) => (
  <ul
    aria-label={ariaLabel}
    className="flex items-center gap-2 overflow-x-auto snap-x select-none scrollbar-none p-1"
  >
    {chips.map(chip => (
      <li key={chip.id} className={`${className} shrink-0 snap-start`}>
        <Chip onClick={() => onChange(chip)} isActive={chip.id === value}>
          {chip.text}
        </Chip>
      </li>
    ))}
  </ul>
);

export default Chips;
