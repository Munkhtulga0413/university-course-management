// Сургалтын тайлан — ховор ашиглагддаг тул динамикаар ачаална
export default function Report({ data }) {
  const totalCredits = data.courses.reduce((sum, c) => sum + Number(c.credits || 0), 0);

  return (
    <section className="report-box">
      <h2>Course Statistics</h2>
      <div className="report-stats">
        <div><span>Нийт хичээл</span><b>{data.courses.length}</b></div>
        <div><span>Нийт оюутан</span><b>{data.authorized ? data.students.length : "—"}</b></div>
        <div><span>Нийт багш</span><b>{data.authorized ? data.teachers.length : "—"}</b></div>
        <div><span>Нийт кредит</span><b>{totalCredits}</b></div>
      </div>

      <table className="report-table">
        <thead>
          <tr><th>Тэнхим</th><th>Хичээл</th><th>Кредит</th></tr>
        </thead>
        <tbody>
          {data.departments.map((d) => {
            const list = data.courses.filter((c) => c.departmentId === d.id);
            return (
              <tr key={d.id}>
                <td>{d.name}</td>
                <td>{list.length}</td>
                <td>{list.reduce((s, c) => s + Number(c.credits || 0), 0)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {!data.authorized && <p className="muted-text">Оюутан, багшийн тоог харахын тулд нэвтэрнэ үү.</p>}
    </section>
  );
}
