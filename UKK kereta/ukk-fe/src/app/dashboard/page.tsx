"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Image from "next/image";

export default function RegisterEmployeePage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nik, setNik] = useState("");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await axios.post(
        "https://ukk-p1.smktelkom-mlg.sch.id/api/employee/register",
        {
          username,
          email,
          password,
          nik,
          name,
          address,
          phone,
        }
      );

      setSuccess("Registrasi karyawan berhasil!");

      setTimeout(() => {
        router.push("/login");
      }, 1500);

    } catch (err) {
      setError("Gagal mendaftar. Periksa data dan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>

      {/* LOGO */}
      <div style={styles.logo}>
        <Image
          src="/logo.png"
          alt="Logo"
          width={48}
          height={48}
          priority
        />
      </div>

      {/* TITLE */}
      <h1 style={styles.title}>Register Karyawan</h1>
      <p style={styles.subtitle}>Buat akun karyawan baru</p>

      {/* ERROR */}
      {error && <div style={styles.error}>{error}</div>}

      {/* SUCCESS */}
      {success && <div style={styles.success}>{success}</div>}

      {/* FORM */}
      <form onSubmit={handleRegister}>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={styles.input}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />

        <input
          type="text"
          placeholder="NIK"
          value={nik}
          onChange={(e) => setNik(e.target.value)}
          required
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Nama Lengkap"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={styles.input}
        />

        <textarea
          placeholder="Alamat"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
          style={styles.textarea}
        />

        <input
          type="text"
          placeholder="No. Telepon"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          style={styles.input}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            ...styles.button,
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "Mendaftar..." : "Register"}
        </button>

      </form>

      {/* FOOTER */}
      <div style={styles.footer}>
        Sudah punya akun?{" "}
        <span
          style={styles.link}
          onClick={() => router.push("/login")}
        >
          Login
        </span>
      </div>

    </div>
  );
}

/* ================= STYLE ================= */

const styles: { [key: string]: React.CSSProperties } = {

  wrapper: {
    textAlign: "center",
  },

  logo: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "12px",
  },

  title: {
    fontSize: "24px",
    fontWeight: 700,
    color: "#0f172a",
  },

  subtitle: {
    fontSize: "14px",
    color: "#64748b",
    marginTop: "6px",
    marginBottom: "24px",
  },

  error: {
    background: "#fee2e2",
    color: "#b91c1c",
    padding: "10px",
    borderRadius: "8px",
    fontSize: "13px",
    marginBottom: "14px",
  },

  success: {
    background: "#dcfce7",
    color: "#166534",
    padding: "10px",
    borderRadius: "8px",
    fontSize: "13px",
    marginBottom: "14px",
  },

  input: {
    width: "100%",
    padding: "11px 12px",
    borderRadius: "8px",
    border: "1px solid #cbd5f5",
    fontSize: "14px",
    marginBottom: "14px",
    outline: "none",
    color: "#000000",
  },

  textarea: {
    width: "100%",
    padding: "11px 12px",
    borderRadius: "8px",
    border: "1px solid #cbd5f5",
    fontSize: "14px",
    marginBottom: "14px",
    outline: "none",
    minHeight: "80px",
    color: "#000000",
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontWeight: 600,
    fontSize: "15px",
    cursor: "pointer",
    marginTop: "6px",
  },

  footer: {
    marginTop: "18px",
    fontSize: "13px",
    color: "#64748b",
  },

  link: {
    color: "#2563eb",
    cursor: "pointer",
    fontWeight: 500,
  },
};
