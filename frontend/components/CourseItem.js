"use client";

import { memo } from "react";

// Нэг хичээлийн мөр. Render болох бүрт Console-д тоолуур нэмэгдэнэ.
function CourseItem({ course, selected, onSelect }) {
  console.count(`Render: ${course.name}`);

  return (
    <li className={selected ? "perf-item selected" : "perf-item"}>
      <span>
        <span className="code-tag">{course.code}</span> {course.name}
      </span>
      <button onClick={() => onSelect(course.id)}>
        {selected ? "Сонгосон ✓" : "Сонгох"}
      </button>
    </li>
  );
}

// Оновчлолгүй хувилбар (өмнөх хэмжилтэд)
export const PlainCourseItem = CourseItem;

// React.memo: props (course, selected, onSelect) өөрчлөгдөөгүй бол дахин render хийхгүй
export default memo(CourseItem);
