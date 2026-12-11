"use client";

import { useEffect, useState } from "react";
import { api } from "./api";

// Тайлангийн бодит тоон мэдээллийг API-аас татна
export function useReportData() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api("/courses"), api("/students"), api("/teachers"), api("/departments")])
      .then(([c, s, t, d]) => {
        if (!c.ok || !d.ok) throw new Error();
        setData({
          courses: c.data,
          students: s.ok ? s.data : [],
          teachers: t.ok ? t.data : [],
          departments: d.data,
          authorized: s.ok && t.ok,
        });
      })
      .catch(() => setError("Тайлангийн мэдээлэл авахад алдаа гарлаа"));
  }, []);

  return { data, error };
}
