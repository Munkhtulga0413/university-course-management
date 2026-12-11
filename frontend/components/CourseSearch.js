"use client";

import { useMemo, useState } from "react";

export default function CourseSearch({ courses }) {
  const [keyword, setKeyword] = useState("");

  // useMemo: courses эсвэл keyword өөрчлөгдөөгүй бол өмнөх үр дүнг ашиглана
  const filteredCourses = useMemo(() => {
    console.log("🔍 Шүүлт тооцоолов:", keyword);
    return courses.filter((course) =>
      (course.name || "").toLowerCase().includes(keyword.toLowerCase())
    );
  }, [courses, keyword]);

  return (
    <section className="card-box">
      <h2>Хичээл хайх</h2>

      <div className="search-bar">
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Хичээлийн нэр..."
        />
        <button onClick={() => setKeyword("")} disabled={!keyword}>
          Цэвэрлэх
        </button>
      </div>

      <p className="muted-text">
        {filteredCourses.length} / {courses.length} хичээл
      </p>

      {filteredCourses.length === 0 ? (
        <p className="empty-text">&quot;{keyword}&quot; нэртэй хичээл олдсонгүй</p>
      ) : (
        <ul className="simple-list">
          {filteredCourses.map((course) => (
            <li key={course.id}>
              <span className="code-tag">{course.code}</span> {course.name}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}