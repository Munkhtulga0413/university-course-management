"use client";

import { useState } from "react";

export default function Welcome() {
  const [name, setName] = useState("");

  return (
    <section className="welcome-box">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Нэрээ оруулна уу"
      />
      <p>Сайн байна уу, {name || "зочин"}</p>
    </section>
  );
}