export default function Sidebar({ title, children }) {
  return (
    <aside className="app-sidebar">
      <h3>{title}</h3>
      {children}
    </aside>
  );
}