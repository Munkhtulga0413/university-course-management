import Image from "next/image";

// next/image: хэмжээг автоматаар багасгаж, WebP/AVIF болгон, lazy ачаална
export default function CourseBanner() {
  return (
    <section className="banner-box">
      <h2>Course Management</h2>
      <Image
        src="/images/course.jpg"
        alt="Course banner"
        width={800}
        height={400}
        sizes="(max-width: 800px) 100vw, 800px"
        style={{ width: "100%", height: "auto" }}
      />
      <p className="muted-text">next/image хувилбар</p>
    </section>
  );
}
