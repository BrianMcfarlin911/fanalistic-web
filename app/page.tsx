import Link from "next/link";

export const metadata = {
  title: "Fanalistic",
  description: "Discover AI-created girls. Explore the gallery or unlock full access for 30 days.",
};

export default function Home(): JSX.Element {
  return (
    <main style={{ padding: 40, fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ fontSize: 36, marginBottom: 20 }}>Fanalistic</h1>

      <p style={{ fontSize: 18, maxWidth: 600 }}>
        Discover AI-created girls. Explore the gallery or unlock full access for 30 days.
      </p>

      <div style={{ marginTop: 30 }}>
        <Link
          href="/gallery"
          style={{
            marginRight: 20,
            padding: "12px 20px",
            background: "#000",
            color: "#fff",
            textDecoration: "none",
            borderRadius: 6,
            display: "inline-block",
          }}
        >
          View Girl Gallery
        </Link>

        <Link
          href="/unlock-gallery"
          style={{
            padding: "12px 20px",
            background: "#eee",
            color: "#000",
            textDecoration: "none",
            borderRadius: 6,
            display: "inline-block",
          }}
        >
          Unlock Gallery ($5 / 30 days)
        </Link>
      </div>
    </main>
  );
}