export default function SuccessPage() {
  return (
    <main style={{ padding: 28, fontFamily: "Arial, sans-serif", maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ fontSize: 34, marginBottom: 10 }}>Payment Successful ✅</h1>
      <p style={{ fontSize: 16, opacity: 0.9, maxWidth: 700 }}>
        Thanks — your purchase went through. If you don’t see your access immediately, give it a moment while
        we confirm the purchase.
      </p>

      <div style={{ marginTop: 18, display: "flex", gap: 12 }}>
        <a
          href="/gallery"
          style={{
            padding: "12px 16px",
            borderRadius: 10,
            background: "#000",
            color: "#fff",
            textDecoration: "none",
            fontWeight: 800,
          }}
        >
          Go to Girl Gallery
        </a>

        <a
          href="/"
          style={{
            padding: "12px 16px",
            borderRadius: 10,
            background: "#eee",
            color: "#000",
            textDecoration: "none",
            fontWeight: 800,
          }}
        >
          Back to Home
        </a>
      </div>
    </main>
  );
}
