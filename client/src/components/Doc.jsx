export default function Doc({ title, updated, children }) {
  return (
    <article className="doc">
      <h1>{title}</h1>
      {updated && <p className="muted">Diperbarui: {updated}</p>}
      {children}
    </article>
  );
}
