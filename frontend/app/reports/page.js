"use client";

import Link from "next/link";
import { useReportData } from "../../lib/useReportData";
import Sidebar from "../../components/Sidebar";
import ReportPanel from "../../components/ReportPanel";
import DynamicChartPanel from "../../components/DynamicChartPanel";

// Дасгал №7: Lazy Loading хувилбар (Б)
export default function ReportsPage() {
  const { data, error } = useReportData();

  return (
    <div className="page-layout">
      <main className="page-main">
        <h1>Тайлан</h1>
        {error && <div className="state-box error">⚠️ {error}</div>}
        {!data && !error && <div className="state-box">⏳ Мэдээлэл ачаалж байна...</div>}
        {data && (
          <>
            <ReportPanel data={data} />
            <DynamicChartPanel courses={data.courses} />
          </>
        )}
      </main>
      <Sidebar title="Code Splitting">
        <p>F12 → Network → <b>JS</b> шүүлтүүр нээгээд товч дарахад шинэ chunk татагдахыг ажигла.</p>
        <p style={{ marginTop: 8 }}>
          Харьцуулах: <Link href="/reports-eager">Lazy-гүй хувилбар →</Link>
        </p>
      </Sidebar>
    </div>
  );
}
