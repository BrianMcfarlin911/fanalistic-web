"use client";

import { useState } from "react";

export default function UnlockGalleryPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function startCheckout() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/stripe/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Later we can include user/return context. Keep simple now.
        body: JSON.stringify({ product: "gallery_pass" }),
      });

      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || "Failed to start checkout.");
      }

      const data = (await res.json()) as { url?: string };
      if (!data.url) throw new Error("Missing checkout URL.");

      window.location.href = data.url;
    } catch (e: any) {
      setError(e?.message ?? "Something went wrong.");
      setLoading(false);
    }
  }

  return (
    <main style={{ padding: 28, fontFamily: "Arial, sans-serif", maxWidth: 900, margin: "0 auto" }}>
      <a href="/gallery" style={{ textDecoration: "none" }}>← Back to Gallery</a>

      <h1 style={{ fontSize: 34, margin: "16px 0 8px 0" }}>Unlock the Girl Gallery</h1>
      <p style={{ fontSize: 16, opacity: 0.9, maxWidth: 700 }}>
        Get full access to the Girl Gallery for <strong>30 days</strong> with a one-time{" "}
        <strong>$5</strong> purchase. Come back anytime during your access period — and when you’re ready,
        subscribe to a creator for ongoing drops.
      </p>

      <div style={{ marginTop: 18, border: "1px solid rgba(0,0,0,0.12)", borderRadius: 14, padding: 16 }}>
        <div style={{ fontWeight: 800, fontSize: 18 }}>$5 one-time</div>
        <div style={{ marginTop: 6, opacity: 0.85 }}>Full gallery access for 30 days</div>
        <div style={{ marginTop: 6, opacity: 0.85 }}>Cancel anytime (it’s one-time, not recurring)</div>

        <button
          onClick={startCheckout}
          disabled={loading}
          style={{
            marginTop: 14,
            padding: "12px 16px",
            borderRadius: 10,
            border: "none",
            background: "#000",
            color: "#fff",
            fontWeight: 800,
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Redirecting to Stripe..." : "Unlock Now ($5)"}
        </button>

        {error && (
          <div style={{ marginTop: 12, color: "crimson", whiteSpace: "pre-wrap" }}>
            {error}
          </div>
        )}
      </div>

      <div style={{ marginTop: 18, opacity: 0.8, fontSize: 13 }}>
        You’ll be redirected to Stripe to complete payment securely.
      </div>
    </main>
  );
}

