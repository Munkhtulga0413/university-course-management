// Статистикийн график — хичээл бүрийн кредит (CSS bar chart)
export default function CourseChart({ courses }) {
  const max = Math.max(...courses.map((c) => Number(c.credits || 0)), 1);

  return (
    <section className="report-box">
      <h2>Хичээлийн кредитийн график</h2>
      <div className="chart">
        {courses.map((c) => (
          <div key={c.id} className="chart-row">
            <span className="chart-label" title={c.name}>{c.name}</span>
            <div className="chart-track">
              <div className="chart-bar" style={{ width: `${(Number(c.credits || 0) / max) * 100}%` }} />
            </div>
            <span className="chart-value">{c.credits}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
