type CardElement = 'section' | 'article' | 'div';
interface Props {
  title?: string;
  className?: string;
  children: React.ReactNode;
  as?: CardElement;
}
const Card = ({ title, className = '', children, as: Tag = 'section' }: Props) => {
  return (
    <Tag className={`${className} p-4.5 border border-line rounded-xl bg-surface`}>
      {title && <h6 className="text-lg text-content font-bold mb-3">{title}</h6>}
      {children}
    </Tag>
  );
};

export default Card;
