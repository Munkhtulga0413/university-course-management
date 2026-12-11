"use client";

import { lazy, Suspense, useState } from "react";

// React.lazy: товч дарах хүртэл Report-ийн код татагдахгүй
const Report = lazy(() => import("./Report"));

export default function ReportPanel({ data }) {
  const [showReport, setShowReport] = useState(false);

  return (
    <section className="card-box">
      <h2>Тайлан (React.lazy + Suspense)</h2>
      {!showReport && (
        <button onClick={() => setShowReport(true)} className="btn-primary">
          Тайлан харах
        </button>
      )}

      {showReport && (
        <Suspense fallback={<p className="muted-text">Тайлан ачаалж байна...</p>}>
          <Report data={data} />
        </Suspense>
      )}
    </section>
  );
}
