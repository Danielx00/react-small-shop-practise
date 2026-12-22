import Card from './Card';

interface Props {
  className?: string;
}

const CardSkeleton = ({ className = '' }: Props) => {
  return (
    <li className={className} aria-hidden="true">
      <Card as="div" className="overflow-hidden motion-safe:animate-pulse">
        <div className="aspect-square max-h-52 sm:max-h-none lg:aspect-4/3 w-full p-2">
          <div className="h-full w-full rounded-lg bg-line" />
        </div>

        <div className="mt-3 md:mt-4 flex h-4 items-center">
          <div className="h-2.5 w-1/3 rounded-full bg-line" />
        </div>

        <div className="mt-1 flex h-10 md:h-12 flex-col justify-around">
          <div className="h-3 w-full rounded-full bg-line" />
          <div className="h-3 w-2/3 rounded-full bg-line" />
        </div>

        <div className="pt-3">
          <div className="mb-3 flex h-6 md:h-7 items-center">
            <div className="h-4 w-1/4 rounded-full bg-line" />
          </div>
          <div className="h-11 w-full rounded-lg bg-line" />
        </div>
      </Card>
    </li>
  );
};

export default CardSkeleton;
