export function EmptyState({ label, title, description }: {
  label: string; title: string; description: string;
}) {
  return (
    <div className="empty-state">
      <div className="empty-meta"><p className="annotation">{label}</p><p className="annotation">To come</p></div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}