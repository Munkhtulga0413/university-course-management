"use client";

import { useCallback, useState } from "react";
import MemoCourseItem, { PlainCourseItem } from "./CourseItem";

export default function PerformanceDemo({ courses }) {
  const [counter, setCounter] = useState(0);
  const [selectedId, setSelectedId] = useState(null);

  // Өмнө / дараа хэмжилтийг солих тохиргоо
  const [useMemoItem, setUseMemoItem] = useState(true);
  const [useCb, setUseCb] = useState(true);

  // useCallback: render бүрт ИЖИЛ функц буцаана
  const handleSelectCb = useCallback((id) => {
    setSelectedId(id);
  }, []);

  // Энгийн функц: render бүрт ШИНЭ функц үүснэ
  const handleSelectPlain = (id) => {
    setSelectedId(id);
  };

  const handleSelect = useCb ? handleSelectCb : handleSelectPlain;
  const Item = useMemoItem ? MemoCourseItem : PlainCourseItem;

  return (
    <section className="card-box">
      <h2>Performance туршилт (React.memo / useCallback)</h2>

      <div className="perf-controls">
        <label>
          <input type="checkbox" checked={useMemoItem}
            onChange={(e) => { console.clear(); setUseMemoItem(e.target.checked); }} />
          React.memo
        </label>
        <label>
          <input type="checkbox" checked={useCb}
            onChange={(e) => { console.clear(); setUseCb(e.target.checked); }} />
          useCallback
        </label>
        <button onClick={() => setCounter((c) => c + 1)} className="btn-primary">
          Counter: {counter}
        </button>
        <button onClick={() => console.clear()} className="perf-clear">
          Console цэвэрлэх
        </button>
      </div>

      <p className="muted-text">
        F12 → Console нээгээд Counter товч дарж, &quot;Render: ...&quot; мөр хэд гарахыг ажигла.
      </p>

      <ul className="simple-list">
        {courses.map((course) => (
          <Item
            key={course.id}
            course={course}
            selected={course.id === selectedId}
            onSelect={handleSelect}
          />
        ))}
      </ul>
    </section>
  );
}
