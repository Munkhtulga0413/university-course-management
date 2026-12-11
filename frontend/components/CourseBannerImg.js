// Харьцуулах хувилбар: энгийн <img> (оновчлолгүй, эх файлыг шууд татна)
export default function CourseBannerImg() {
  return (
    <section className="banner-box">
      <h2>Course Management</h2>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/course.jpg"
        alt="Course banner"
        width={800}
        height={400}
        style={{ width: "100%", height: "auto" }}
      />
      <p className="muted-text">Энгийн &lt;img&gt; хувилбар</p>
    </section>
  );
}
