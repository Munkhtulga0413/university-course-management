"use client";

import { useState } from "react";

export default function CourseSelector({ courses }) {
  const [selected, setSelected] = useState(null);

  return (
    <section className="card-box">
      <h2>Хичээл сонгох</h2>

      <div className="chip-list">
        {courses.map((course) => (
          <button
            key={course.id}
            onClick={() => setSelected(course)}
            className={selected?.id === course.id ? "chip active" : "chip"}
          >
            {course.name}
          </button>
        ))}
      </div>

      {selected && (
        <div className="detail-card">
          <h3>{selected.name}</h3>
          <p><b>ID:</b> {selected.id}</p>
          <p><b>Код:</b> {selected.code}</p>
          <p><b>Кредит:</b> {selected.credits}</p>
          <button onClick={() => setSelected(null)} className="link-btn">
            Хаах
          </button>
        </div>
      )}
    </section>
  );
}