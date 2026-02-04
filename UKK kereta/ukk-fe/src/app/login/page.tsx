"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Image from "next/image";
export default function LoginPage() {
  const router = useRouter();

  const [email, setemail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const res = await axios.post("https://ukk-p1.smktelkom-mlg.sch.id/api/app-user/auth", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "petugas") {
        router.push("/dashboard");
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      setError("email atau password salah");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      
      {/* Logo */}
    <div style={styles.logo}>
  <Image
    src="/logo.png"
    alt="Logo"
    width={48}
    height={48}
    priority
  />
</div>

      {/* Title */}
      <h1 style={styles.title}>Selamat Datang</h1>
      <p style={styles.subtitle}>
        Enter your credentials to access your account
      </p>

      {/* Error */}
      {error && <div style={styles.error}>{error}</div>}

      {/* Form */}
      <form onSubmit={handleLogin}>
        
        <input
          type="text"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setemail (e.target.value)}
          required
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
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
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      {/* Footer */}
      <div style={styles.footer}>
        Forgot your password?{" "}
        <span style={styles.link}>Reset Password</span>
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
    marginBottom: "16px",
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
