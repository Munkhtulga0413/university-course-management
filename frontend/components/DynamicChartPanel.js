"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

// next/dynamic: Chart компонентыг тусдаа chunk болгон хэрэгтэй үед ачаална
const CourseChart = dynamic(() => import("./CourseChart"), {
  loading: () => <p className="muted-text">График ачаалж байна...</p>,
});

export default function DynamicChartPanel({ courses }) {
  const [showChart, setShowChart] = useState(false);

  return (
    <section className="card-box">
      <h2>График (next/dynamic)</h2>
      {!showChart && (
        <button onClick={() => setShowChart(true)} className="btn-primary">
          График нээх
        </button>
      )}
      {showChart && <CourseChart courses={courses} />}
    </section>
  );
}
