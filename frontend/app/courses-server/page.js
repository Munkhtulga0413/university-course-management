import Link from "next/link";
import CourseBanner from "../../components/CourseBanner";
import CourseBannerImg from "../../components/CourseBannerImg";

// Дасгал №6: Server Component дээр өгөгдөлд тохирсон caching

export default async function CoursesServerPage({ searchParams }) {
  const { img } = await searchParams;

  // Хичээл байнга өөрчлөгддөг → хүсэлт бүрт шинээр авна
  const coursesRes = await fetch(`${process.env.API_URL}/courses`, {
    cache: "no-store",
  });

  // Тэнхим ховор өөрчлөгддөг → 60 секунд кешлээд дараа нь дахин баталгаажуулна
  const departmentsRes = await fetch(`${process.env.API_URL}/departments`, {
    next: { revalidate: 60 },
  });

  if (!coursesRes.ok || !departmentsRes.ok) {
    throw new Error("Мэдээлэл авахад алдаа гарлаа");
  }

  const courses = await coursesRes.json();
  const departments = await departmentsRes.json();

  return (
    <div className="page-layout">
      <main className="page-main">
        <h1>Server Component + Caching</h1>

        <div className="img-switch">
          Зураг:{" "}
          <Link href="/courses-server" className={img !== "plain" ? "active" : ""}>next/image</Link>
          <Link href="/courses-server?img=plain" className={img === "plain" ? "active" : ""}>&lt;img&gt;</Link>
        </div>

        {img === "plain" ? <CourseBannerImg /> : <CourseBanner />}

        <section className="card-box">
          <h2>Хичээлүүд <span className="cache-tag">cache: &quot;no-store&quot;</span></h2>
          <ul className="simple-list">
            {courses.map((course) => (
              <li key={course.id}>
                <span className="code-tag">{course.code}</span> {course.name}
              </li>
            ))}
          </ul>
        </section>

        <section className="card-box">
          <h2>Тэнхимүүд <span className="cache-tag">revalidate: 60</span></h2>
          <ul className="simple-list">
            {departments.map((d) => (
              <li key={d.id}>
                <span className="code-tag">{d.code}</span> {d.name}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
