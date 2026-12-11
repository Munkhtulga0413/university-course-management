"use client";

import { useUser } from "../context/UserContext";

// Context-оос эрхийг уншиж, эрхэд тохирсон товч харуулна
export default function CourseActions() {
  const { user } = useUser();

  return (
    <div className="course-actions">
      {(user?.role === "admin" || user?.role === "teacher") && (
        <button className="btn-primary">+ Course нэмэх</button>
      )}
      {user?.role === "admin" && (
        <button className="btn-danger">Course устгах</button>
      )}
      {user?.role === "student" && (
        <p className="muted-text">Оюутан зөвхөн харах эрхтэй.</p>
      )}
      {!user && <p className="muted-text">Нэвтэрч орсны дараа үйлдэл хийх боломжтой.</p>}
    </div>
  );
}
