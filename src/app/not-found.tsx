import Link from "next/link";

// Safety-net for paths Next can't resolve to any [lang] segment at all
// (so app/[lang]/not-found.tsx never gets a chance to render). Locale is
// unknowable here since routing never got that far, so this stays
// English-only and minimal — it needs its own <html>/<body> since it sits
// outside the [lang] layout that normally provides them.
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100svh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#081a2e",
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <div>
          <p style={{ fontSize: 14, fontWeight: 600, letterSpacing: "0.08em", color: "#3fc6c6" }}>404</p>
          <h1 style={{ fontSize: 32, fontWeight: 700, margin: "16px 0" }}>This page doesn&apos;t exist</h1>
          <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: 24 }}>
            The page you&apos;re looking for isn&apos;t here, or it may have moved.
          </p>
          <Link
            href="/en"
            style={{
              display: "inline-block",
              background: "#d9a441",
              color: "#081a2e",
              fontWeight: 600,
              padding: "12px 28px",
              borderRadius: 999,
              textDecoration: "none",
            }}
          >
            Back to Home
          </Link>
        </div>
      </body>
    </html>
  );
}
