"use client";

import { useEffect, useState } from "react";
import axios from "axios";

interface Train {
  id: number;
  train_code: string;
  train_name: string;
  created_at: string;
}

export default function KeretaPage() {

  const [trains, setTrains] = useState<Train[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Ambil data saat halaman dibuka
  useEffect(() => {
    fetchTrains();
  }, []);

  async function fetchTrains() {
    try {
      const res = await axios.get(
        "https://ukk-p1.smktelkom-mlg.sch.id/api/train"
      );

      setTrains(res.data.data);
      setLoading(false);

    } catch (err) {
      setError("Gagal mengambil data kereta");
      setLoading(false);
    }
  }

  return (
    <div>

      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>Data Kereta</h1>

        <button style={styles.addBtn}>
          + Tambah Kereta
        </button>
      </div>

      {/* Loading */}
      {loading && <p>Loading data...</p>}

      {/* Error */}
      {error && <p style={styles.error}>{error}</p>}

      {/* Table */}
      {!loading && !error && (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>

            <thead>
              <tr>
                <th>No</th>
                <th>Kode Kereta</th>
                <th>Nama Kereta</th>
                <th>Tanggal Dibuat</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {trains.map((item, index) => (
                <tr key={item.id}>

                  <td>{index + 1}</td>
                  <td>{item.train_code}</td>
                  <td>{item.train_name}</td>
                  <td>
                    {new Date(item.created_at).toLocaleDateString()}
                  </td>

                  <td>
                    <button style={styles.editBtn}>Edit</button>
                    <button style={styles.deleteBtn}>Hapus</button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}

    </div>
  );
}

/* ================= STYLE ================= */

const styles: { [key: string]: React.CSSProperties } = {

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  title: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#0f172a",
  },

  addBtn: {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: 500,
  },

  error: {
    color: "#dc2626",
    background: "#fee2e2",
    padding: "10px",
    borderRadius: "6px",
  },

  tableWrapper: {
    background: "white",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: {
    background: "#1e3a8a",
    color: "white",
  },

  td: {
    padding: "10px",
  },

  editBtn: {
    background: "#facc15",
    border: "none",
    padding: "5px 10px",
    borderRadius: "5px",
    marginRight: "6px",
    cursor: "pointer",
  },

  deleteBtn: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "5px 10px",
    borderRadius: "5px",
    cursor: "pointer",
  },

};
