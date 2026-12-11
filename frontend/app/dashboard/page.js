"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "../../context/UserContext";

const API = process.env.NEXT_PUBLIC_API_URL;

// Component-ийн гадна: зөвхөн хүсэлт илгээнэ, state өөрчлөхгүй
async function api(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
      ...options.headers,
    },
  });
  const body = await res.json().catch(() => ({}));
  // { success, data } хэлбэртэй хариуг задлах (MongoDB Student API)
  const data = body && typeof body === "object" && "success" in body && "data" in body
    ? body.data
    : body;
  return { status: res.status, ok: res.ok, data };
}

const input = { padding: 6, border: "1px solid #ccc", borderRadius: 4 };
const btn = { padding: "6px 12px", background: "#111", color: "#fff", borderRadius: 4 };
const section = { marginTop: 28, paddingTop: 16, borderTop: "1px solid #eee" };

export default function DashboardPage() {
  const router = useRouter();
  const { user, setUser } = useUser();

  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [courseForm, setCourseForm] = useState({ code: "", name: "", credits: "" });
  const [studentForm, setStudentForm] = useState({ code: "", firstName: "", lastName: "", email: "" });
  const [deptForm, setDeptForm] = useState({ code: "", name: "" });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ code: "", name: "", credits: "" });

  // Эрхийн бодлого
  const role = user?.role;
  const canEditCourse = role === "admin" || role === "teacher";
  const canDeleteCourse = role === "admin";
  const canAddStudent = role === "admin" || role === "teacher";
  const canAddDepartment = role === "admin";

  const logout = () => {
    setUser(null);
    router.replace("/login");
  };

  // Хариуг шалгаад амжилттай бол setter-ээр хадгална
  const handle = (result, onOk) => {
    if (result.status === 401) return logout();
    if (!result.ok) return setError(result.data.errors?.[0]?.message || result.data.message || "Алдаа гарлаа");
    setError("");
    onOk?.(result.data);
  };

  const loadCourses = () => api("/courses").then((r) => handle(r, setCourses));
  const loadStudents = () => api("/students").then((r) => handle(r, setStudents));

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      router.replace("/login");
      return;
    }
    api("/courses").then((r) => handle(r, setCourses));
    api("/students").then((r) => handle(r, setStudents));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- Хичээл ----------
  const addCourse = async (e) => {
    e.preventDefault();
    const r = await api("/courses", {
      method: "POST",
      body: JSON.stringify({
        ...courseForm,
        credits: Number(courseForm.credits),
        departmentId: 1,
        teacherId: 1,
        roomId: 1,
      }),
    });
    handle(r, () => {
      setCourseForm({ code: "", name: "", credits: "" });
      loadCourses();
    });
  };

  const startEdit = (c) => {
    setEditingId(c.id);
    setEditForm({ code: c.code, name: c.name, credits: c.credits });
  };

  const saveEdit = async (id) => {
    const r = await api(`/courses/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ ...editForm, credits: Number(editForm.credits) }),
    });
    handle(r, () => {
      setEditingId(null);
      loadCourses();
    });
  };

  const deleteCourse = async (id) => {
    const r = await api(`/courses/${id}`, { method: "DELETE" });
    handle(r, loadCourses);
  };

  // ---------- Оюутан ----------
  const addStudent = async (e) => {
    e.preventDefault();
    const r = await api("/students", {
      method: "POST",
      body: JSON.stringify(studentForm),
    });
    handle(r, () => {
      setStudentForm({ code: "", firstName: "", lastName: "", email: "" });
      loadStudents();
    });
  };

  // ---------- Тэнхим ----------
  const addDepartment = async (e) => {
    e.preventDefault();
    const r = await api("/departments", {
      method: "POST",
      body: JSON.stringify(deptForm),
    });
    handle(r, () => {
      setSuccess(`"${deptForm.name}" тэнхим нэмэгдлээ`);
      setDeptForm({ code: "", name: "" });
      setTimeout(() => setSuccess(""), 3000);
    });
  };

  if (!user) return null;

  return (
    <main style={{ padding: 24, maxWidth: 800 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ fontSize: 24 }}>Хяналтын самбар</h1>
          <p>Сайн байна уу, {user.username} ({user.role})</p>
        </div>
        <button onClick={logout} style={{ padding: 8 }}>Гарах</button>
      </div>

      {error && <p style={{ color: "crimson", marginTop: 12 }}>{error}</p>}
      {success && <p style={{ color: "green", marginTop: 12 }}>{success}</p>}

      {/* ---------- Хичээлүүд ---------- */}
      <section style={section}>
        <h2 style={{ fontSize: 18 }}>Хичээлүүд</h2>

        {canEditCourse && (
          <form onSubmit={addCourse} style={{ display: "flex", gap: 8, margin: "12px 0" }}>
            <input style={input} placeholder="Код" value={courseForm.code}
              onChange={(e) => setCourseForm({ ...courseForm, code: e.target.value })} />
            <input style={input} placeholder="Нэр" value={courseForm.name}
              onChange={(e) => setCourseForm({ ...courseForm, name: e.target.value })} />
            <input style={{ ...input, width: 80 }} type="number" placeholder="Кредит" value={courseForm.credits}
              onChange={(e) => setCourseForm({ ...courseForm, credits: e.target.value })} />
            <button type="submit" style={btn}>Нэмэх</button>
          </form>
        )}

        <ul>
          {courses.map((c) => (
            <li key={c.id} style={{ marginBottom: 6 }}>
              {editingId === c.id ? (
                <span style={{ display: "inline-flex", gap: 6 }}>
                  <input style={{ ...input, width: 100 }} value={editForm.code}
                    onChange={(e) => setEditForm({ ...editForm, code: e.target.value })} />
                  <input style={input} value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
                  <input style={{ ...input, width: 60 }} type="number" value={editForm.credits}
                    onChange={(e) => setEditForm({ ...editForm, credits: e.target.value })} />
                  <button onClick={() => saveEdit(c.id)} style={{ color: "green" }}>Хадгалах</button>
                  <button onClick={() => setEditingId(null)}>Болих</button>
                </span>
              ) : (
                <>
                  {c.code} — {c.name} ({c.credits} кр)
                  {canEditCourse && (
                    <button onClick={() => startEdit(c)} style={{ marginLeft: 8, color: "#2563eb" }}>
                      Засах
                    </button>
                  )}
                  {canDeleteCourse && (
                    <button onClick={() => deleteCourse(c.id)} style={{ marginLeft: 8, color: "crimson" }}>
                      Устгах
                    </button>
                  )}
                </>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Оюутнууд ---------- */}
      <section style={section}>
        <h2 style={{ fontSize: 18 }}>Оюутнууд</h2>

        {canAddStudent && (
          <form onSubmit={addStudent} style={{ display: "flex", gap: 8, margin: "12px 0" }}>
            <input style={{ ...input, width: 120 }} placeholder="Код (ST2026099)" value={studentForm.code}
              onChange={(e) => setStudentForm({ ...studentForm, code: e.target.value })} />
            <input style={input} placeholder="Овог" value={studentForm.lastName}
              onChange={(e) => setStudentForm({ ...studentForm, lastName: e.target.value })} />
            <input style={input} placeholder="Нэр" value={studentForm.firstName}
              onChange={(e) => setStudentForm({ ...studentForm, firstName: e.target.value })} />
            <input style={input} type="email" placeholder="Имэйл" value={studentForm.email}
              onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })} />
            <button type="submit" style={btn}>Бүртгэх</button>
          </form>
        )}

        <ul>
          {students.map((s) => (
            <li key={s.id} style={{ marginBottom: 6 }}>
              <span className="code-tag">{s.code}</span> {s.lastName} {s.firstName} — {s.email}
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Тэнхим нэмэх (зөвхөн Admin) ---------- */}
      {canAddDepartment && (
        <section style={section}>
          <h2 style={{ fontSize: 18 }}>Тэнхим нэмэх</h2>
          <form onSubmit={addDepartment} style={{ display: "flex", gap: 8, margin: "12px 0" }}>
            <input style={{ ...input, width: 100 }} placeholder="Код (PH)" value={deptForm.code}
              onChange={(e) => setDeptForm({ ...deptForm, code: e.target.value })} />
            <input style={input} placeholder="Нэр (Physics)" value={deptForm.name}
              onChange={(e) => setDeptForm({ ...deptForm, name: e.target.value })} />
            <button type="submit" style={btn}>Нэмэх</button>
          </form>
        </section>
      )}
    </main>
  );
}