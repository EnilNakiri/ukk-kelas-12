"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Image from "next/image";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setname] = useState("");
  const [email, setEmail] = useState("");
  const [grade, setGrade] = useState("");
  const [password, setPassword] = useState("");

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
        "https://ukk-p1.smktelkom-mlg.sch.id/api/app-user",
        {
          name,
          email,
          grade,
          password,
        }
      );

      setSuccess("Registrasi berhasil! Silakan login.");

      setTimeout(() => {
        router.push("/login");
      }, 1500);

    } catch (err) {
      setError("Gagal mendaftar. Coba lagi.");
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
      <h1 style={styles.title}>Register</h1>
      <p style={styles.subtitle}>
        Buat akun baru untuk melanjutkan
      </p>

      {/* ERROR */}
      {error && <div style={styles.error}>{error}</div>}

      {/* SUCCESS */}
      {success && <div style={styles.success}>{success}</div>}

      {/* FORM */}
      <form onSubmit={handleRegister}>

        {/* name */}
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setname(e.target.value)}
          required
          style={styles.input}
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />

        {/* Grade */}
        <select
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
          required
          style={styles.select}
        >
          <option value="">Pilih Kelas</option>
          <option value="X">X</option>
          <option value="XI">XI</option>
          <option value="XII">XII</option>
        </select>

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />

        {/* Button */}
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
    color: "#0f172a",
    background: "#ffffff",
  },

  select: {
    width: "100%",
    padding: "11px 12px",
    borderRadius: "8px",
    border: "1px solid #cbd5f5",
    fontSize: "14px",
    marginBottom: "14px",
    outline: "none",
    color: "#0f172a",
    background: "#ffffff",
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
