"use client";

import { useState } from "react";
import Link from "next/link";
import { useReportData } from "../../lib/useReportData";
import Sidebar from "../../components/Sidebar";
import Report from "../../components/Report";
import CourseChart from "../../components/CourseChart";

// Дасгал №7, 33: Lazy Loading АШИГЛААГҮЙ хувилбар (А) — харьцуулалтад
export default function ReportsEagerPage() {
  const { data, error } = useReportData();
  const [showReport, setShowReport] = useState(false);
  const [showChart, setShowChart] = useState(false);

  return (
    <div className="page-layout">
      <main className="page-main">
        <h1>Тайлан — Lazy Loading-гүй</h1>
        {error && <div className="state-box error">⚠️ {error}</div>}
        {!data && !error && <div className="state-box">⏳ Мэдээлэл ачаалж байна...</div>}
        {data && (
          <>
            <section className="card-box">
              <h2>Тайлан (шууд import)</h2>
              {showReport ? <Report data={data} /> : (
                <button onClick={() => setShowReport(true)} className="btn-primary">Тайлан харах</button>
              )}
            </section>
            <section className="card-box">
              <h2>График (шууд import)</h2>
              {showChart ? <CourseChart courses={data.courses} /> : (
                <button onClick={() => setShowChart(true)} className="btn-primary">График нээх</button>
              )}
            </section>
          </>
        )}
      </main>
      <Sidebar title="Харьцуулалт">
        <p>Энд Report, Chart-ийн код хуудас нээгдэхэд шууд татагдана. Товч дарахад шинэ chunk татагдахгүй.</p>
        <p style={{ marginTop: 8 }}><Link href="/reports">← Lazy хувилбар</Link></p>
      </Sidebar>
    </div>
  );
}
