export default function Card({ children, className = '', hover = false, ...props }) {
  return (
    <div
      className={`card-surface rounded-2xl ${hover ? 'transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-500/10' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
