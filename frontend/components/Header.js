"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useUser } from "../context/UserContext";
import UserInfo from "./UserInfo";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/courses", label: "Courses" },
  { href: "/students", label: "Students" },
  { href: "/reports", label: "Reports" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, setUser } = useUser();

  if (pathname === "/login") return null;

  const logout = () => {
    setUser(null);          // Context цэвэрлэх
    router.replace("/login");
  };

  return (
    <header className="app-header">
      <div className="app-brand">
        <span className="app-logo">U</span>
        University Course Management
      </div>

      <nav className="app-nav">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={pathname === l.href ? "active" : ""}>
            {l.label}
          </Link>
        ))}
      </nav>

      <div className="app-user">
        {user ? (
          <>
            <UserInfo />
            <button onClick={logout} className="header-logout">Гарах</button>
          </>
        ) : (
          <Link href="/login" className="header-login">Нэвтрэх</Link>
        )}
      </div>
    </header>
  );
}