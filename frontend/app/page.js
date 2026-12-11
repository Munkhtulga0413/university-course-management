import Link from "next/link";
import Welcome from "../components/welcome";

export default function Home() {
  return (
    <div className="page-layout">
      <main className="page-main">
        <h1>University Course Management</h1>
        <Welcome />
        <p>Сургалтын удирдлагын систем</p>
        <p style={{ marginTop: 16 }}>
          <Link href="/login">Нэвтрэх →</Link>
        </p>
      </main>
    </div>
  );
}