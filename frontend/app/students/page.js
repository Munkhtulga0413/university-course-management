"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { api } from "../../lib/api";
import Sidebar from "../../components/Sidebar";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");

  // dependency [] → зөвхөн анх нэг удаа татна
  useEffect(() => {
    api("/students")
      .then((r) => {
        if (r.status === 401) throw new Error("401");
        if (!r.ok) throw new Error(r.data.message);
        setStudents(r.data);
      })
      .catch((e) =>
        setError(e.message === "401" ? "Оюутны жагсаалт харахын тулд нэвтэрнэ үү." : "Мэдээлэл авахад алдаа гарлаа")
      )
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const k = keyword.toLowerCase();
    return students.filter((s) =>
      `${s.code} ${s.lastName} ${s.firstName} ${s.email}`.toLowerCase().includes(k)
    );
  }, [students, keyword]);

  return (
    <div className="page-layout">
      <main className="page-main">
        <h1>Оюутнууд</h1>

        {loading && <div className="state-box">⏳ Мэдээлэл ачаалж байна...</div>}
        {error && (
          <div className="state-box error">
            ⚠️ {error} {error.includes("нэвтэрнэ") && <Link href="/login">Нэвтрэх →</Link>}
          </div>
        )}

        {!loading && !error && (
          <section className="card-box">
            <div className="search-bar">
              <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Нэр эсвэл имэйлээр хайх..."
              />
            </div>
            <p className="muted-text">{filtered.length} / {students.length} оюутан</p>
            <ul className="simple-list">
              {filtered.map((s) => (
                <li key={s.id}>
                  <span className="code-tag">{s.code}</span> <b>{s.lastName} {s.firstName}</b> <span className="muted-text">— {s.email}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Sidebar title="Тусламж">
        <p>Оюутны мэдээллийг харахад нэвтрэх шаардлагатай (JWT).</p>
      </Sidebar>
    </div>
  );
}
