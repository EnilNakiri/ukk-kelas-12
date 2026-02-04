import type { ReactNode } from "react";

export default function LoginLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>{children}</div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f7fc",
    fontFamily: "Inter, system-ui, sans-serif",
    padding: "24px",
  },

  container: {
    width: "100%",
    maxWidth: "420px",
    background: "#ffffff",
    borderRadius: "16px",
    padding: "36px 32px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
  },
};
