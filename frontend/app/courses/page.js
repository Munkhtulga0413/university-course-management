"use client";

import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import Sidebar from "../../components/Sidebar";
import CourseSearch from "../../components/CourseSearch";
import CourseSelector from "../../components/CourseSelector";
import CourseActions from "../../components/CourseActions";
import PerformanceDemo from "../../components/PerformanceDemo";

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);   // Эхлэхдээ ачаалж байна
  const [error, setError] = useState("");

  useEffect(() => {
    api("/courses")
      .then((r) => {
        if (!r.ok) throw new Error(r.data.message);
        setCourses(r.data);
      })
      .catch(() => setError("Мэдээлэл авахад алдаа гарлаа"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-layout">
      <main className="page-main">
        <h1>Хичээлүүд</h1>
        <CourseActions />

        {loading && <div className="state-box">⏳ Мэдээлэл ачаалж байна...</div>}

        {error && <div className="state-box error">⚠️ {error}</div>}

        {!loading && !error && (
          <>
            <CourseSearch courses={courses} />
            <CourseSelector courses={courses} />
            <PerformanceDemo courses={courses} />
          </>
        )}
      </main>

      <Sidebar title="Төлөв (useState)">
        <p>loading: <b>{String(loading)}</b></p>
        <p>error: <b>{error || "—"}</b></p>
        <p>courses: <b>{courses.length}</b></p>
      </Sidebar>
    </div>
  );
}