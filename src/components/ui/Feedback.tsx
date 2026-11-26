import { Link } from "react-router";
export function LoadingGrid() {
  return (
    <div className="product-grid">
      {Array.from({ length: 8 }, (_, i) => (
        <div className="skeleton product-skeleton" key={i} />
      ))}
    </div>
  );
}
export function ErrorState({ message }: { message: string }) {
  return (
    <div className="empty">
      <h3>We couldn't load this just now.</h3>
      <p>{message}</p>
      <button className="button button-outline" onClick={() => location.reload()}>
        Try again
      </button>
    </div>
  );
}
export function EmptyState({
  title,
  description,
  action = "/products",
}: {
  title: string;
  description: string;
  action?: string;
}) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      <p>{description}</p>
      <Link className="button button-green" to={action}>
        Find something good →
      </Link>
    </div>
  );
}
