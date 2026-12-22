import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

type CardElement = 'section' | 'article' | 'div';
type HeadingLevel = 'h2' | 'h3' | 'h4';

interface Props {
  title?: string;
  titleAs?: HeadingLevel;
  className?: string;
  children: ReactNode;
  as?: CardElement;
}

const Card = ({
  title,
  titleAs: Heading = 'h2',
  className,
  children,
  as: Tag = 'section',
}: Props) => (
  <Tag className={twMerge('p-4.5 border border-line rounded-xl bg-surface', className)}>
    {title && <Heading className="text-lg text-content font-bold mb-3">{title}</Heading>}
    {children}
  </Tag>
);

export default Card;
