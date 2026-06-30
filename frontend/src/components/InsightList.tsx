interface InsightListProps {
  title: string;
  items: string[];
}

export function InsightList({ title, items }: InsightListProps) {
  return (
    <section className="result-card">
      <header className="result-card__header">
        <h3>{title}</h3>
      </header>
      <ul className="result-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
