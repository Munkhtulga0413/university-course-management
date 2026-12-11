"use client";

import { useUser } from "../context/UserContext";

const ROLE_LABEL = { admin: "Админ", teacher: "Багш", student: "Оюутан" };

export default function UserInfo() {
  const { user } = useUser();

  if (!user) return <p>Нэвтрээгүй байна</p>;

  return (
    <div className="user-info">
      <span>{user.username}</span>
      <span className={`role-badge role-${user.role}`}>
        {ROLE_LABEL[user.role] || user.role}
      </span>
    </div>
  );
}