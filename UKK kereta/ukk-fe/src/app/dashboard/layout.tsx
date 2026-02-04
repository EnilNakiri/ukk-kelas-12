import type { ReactNode } from "react";
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div style={styles.wrapper}>

      {/* Sidebar */}
      <aside style={styles.sidebar}>

        <h2 style={styles.logo}>🚆 KAI Admin</h2>

        <nav style={styles.menu}>
          <Link href="/dashboard" style={styles.link}>Dashboard</Link>
          <Link href="/dashboard/kereta" style={styles.link}>Kereta</Link>
          <Link href="/dashboard/gerbong" style={styles.link}>Gerbong</Link>
          <Link href="/dashboard/kursi" style={styles.link}>Kursi</Link>
          <Link href="/dashboard/jadwal" style={styles.link}>Jadwal</Link>
          <Link href="/dashboard/petugas" style={styles.link}>Petugas</Link>
          <Link href="/dashboard/pelanggan" style={styles.link}>Pelanggan</Link>
          <Link href="/dashboard/transaksi" style={styles.link}>Transaksi</Link>
          <Link href="/dashboard/laporan" style={styles.link}>Laporan</Link>

          <hr style={{ margin: "12px 0" }} />

          <Link href="/login" style={styles.logout}>Logout</Link>
        </nav>

      </aside>

      {/* Main */}
      <main style={styles.main}>
        {children}
      </main>

    </div>
  );
}

/* ========== STYLE ========== */

const styles: { [key: string]: React.CSSProperties } = {

  wrapper: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "Inter, sans-serif",
    background: "#f8fafc",
  },

  sidebar: {
    width: "240px",
    background: "#1e3a8a",
    color: "white",
    padding: "24px",
  },

  logo: {
    marginBottom: "30px",
    fontSize: "20px",
    fontWeight: "bold",
  },

  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  link: {
    color: "#e0e7ff",
    textDecoration: "none",
    padding: "8px 12px",
    borderRadius: "6px",
  },

  logout: {
    color: "#fecaca",
    textDecoration: "none",
    padding: "8px 12px",
    borderRadius: "6px",
  },

  main: {
    flex: 1,
    padding: "32px",
  },

};
