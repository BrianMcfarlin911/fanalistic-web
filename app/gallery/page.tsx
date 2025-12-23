import React from "react";

type Girl = {
    id: string;
    name: string;
    tagline: string;
    imageUrl: string;
    isFeatured?: boolean;
};

const GIRLS: Girl[] = [
    {
        id: "nova",
        name: "Nova",
        tagline: "Glam • Confident • Nightlife",
        imageUrl:
            "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
        isFeatured: true,
    },
    {
        id: "ivy",
        name: "Ivy",
        tagline: "Cute • Cozy • Girl-next-door",
        imageUrl:
            "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "aria",
        name: "Aria",
        tagline: "Alt • Bold • Edge",
        imageUrl:
            "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "luna",
        name: "Luna",
        tagline: "Luxury • Calm • High taste",
        imageUrl:
            "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "mila",
        name: "Mila",
        tagline: "Fit • Energetic • Sunshine",
        imageUrl:
            "https://images.unsplash.com/photo-1524503033411-f7a2fe8c7f55?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "sage",
        name: "Sage",
        tagline: "Nerdy • Sweet • Smart",
        imageUrl:
            "https://images.unsplash.com/photo-1524502397800-2eeaad7c3fe5?auto=format&fit=crop&w=1200&q=80",
    },
];

export default function GalleryPage() {
    // TEMP: hardcoded gate. Next step we connect this to Supabase entitlement.
    const hasGalleryAccess = false;

    const previewCount = 6; // you can lower this if you want a harder lock
    const visibleGirls = hasGalleryAccess ? GIRLS : GIRLS.slice(0, previewCount);

    return (
        <main style={styles.page}>
            <header style={styles.header}>
                <div>
                    <h1 style={styles.h1}>Girl Gallery</h1>
                    <p style={styles.subtext}>
                        Browse the gallery. Unlock full access for{" "}
                        <strong>$5 / 30 days</strong>.
                    </p>
                </div>

                <div style={styles.headerActions}>
                    <a href="/" style={styles.linkButton}>
                        Home
                    </a>
                    <a href="/unlock-gallery" style={styles.primaryButton}>
                        Unlock Gallery ($5)
                    </a>
                </div>
            </header>

            {!hasGalleryAccess && (
                <section style={styles.notice}>
                    <div style={styles.noticeInner}>
                        <div>
                            <div style={styles.noticeTitle}>Locked Gallery</div>
                            <div style={styles.noticeText}>
                                You’re seeing a preview. Unlock full gallery access for 30 days.
                            </div>
                        </div>
                        <a href="/unlock-gallery" style={styles.primaryButton}>
                            Unlock Now
                        </a>
                    </div>
                </section>
            )}

            <section style={styles.grid}>
                {visibleGirls.map((g) => (
                    <article key={g.id} style={styles.card}>
                        <div style={styles.imageWrap}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={g.imageUrl} alt={g.name} style={styles.image} />

                            {/* Featured badge */}
                            {g.isFeatured && <div style={styles.badge}>Featured</div>}

                            {/* Lock overlay on preview mode */}
                            {!hasGalleryAccess && (
                                <div style={styles.lockOverlay}>
                                    <div style={styles.lockBox}>
                                        <div style={styles.lockTitle}>Locked</div>
                                        <div style={styles.lockText}>
                                            Unlock full gallery for <strong>$5 / 30 days</strong>
                                        </div>
                                        <a href="/unlock-gallery" style={styles.primaryButtonSmall}>
                                            Unlock
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div style={styles.cardBody}>
                            <div style={styles.cardTopRow}>
                                <div>
                                    <div style={styles.name}>{g.name}</div>
                                    <div style={styles.tagline}>{g.tagline}</div>
                                </div>

                                <a
                                    href={`/creator/${g.id}`}
                                    style={styles.secondaryButtonSmall}
                                    title="View creator profile"
                                >
                                    View
                                </a>
                            </div>
                        </div>
                    </article>
                ))}
            </section>

            {!hasGalleryAccess && (
                <footer style={styles.footer}>
                    <div style={styles.footerCard}>
                        <div style={{ fontWeight: 700, marginBottom: 6 }}>
                            Ready to explore everything?
                        </div>
                        <div style={{ opacity: 0.9, marginBottom: 14 }}>
                            Unlock full gallery access for 30 days. Upgrade to creator
                            subscriptions anytime.
                        </div>
                        <a href="/unlock-gallery" style={styles.primaryButton}>
                            Unlock Gallery ($5)
                        </a>
                    </div>
                </footer>
            )}
        </main>
    );
}

const styles: Record<string, React.CSSProperties> = {
    page: {
        padding: 28,
        fontFamily: "Arial, sans-serif",
        maxWidth: 1100,
        margin: "0 auto",
    },
    header: {
        display: "flex",
        justifyContent: "space-between",
        gap: 16,
        alignItems: "flex-start",
        marginBottom: 18,
    },
    h1: { fontSize: 34, margin: 0 },
    subtext: { margin: "8px 0 0 0", fontSize: 16, opacity: 0.85 },
    headerActions: { display: "flex", gap: 10, alignItems: "center" },

    notice: {
        border: "1px solid rgba(0,0,0,0.12)",
        borderRadius: 12,
        padding: 14,
        margin: "16px 0 20px 0",
        background: "rgba(0,0,0,0.03)",
    },
    noticeInner: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 12,
    },
    noticeTitle: { fontWeight: 800, fontSize: 16, marginBottom: 4 },
    noticeText: { opacity: 0.85 },

    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
        gap: 16,
    },
    card: {
        border: "1px solid rgba(0,0,0,0.10)",
        borderRadius: 14,
        overflow: "hidden",
        background: "#fff",
    },
    imageWrap: { position: "relative", width: "100%", height: 320 },
    image: { width: "100%", height: "100%", objectFit: "cover", display: "block" },
    badge: {
        position: "absolute",
        top: 12,
        left: 12,
        background: "rgba(0,0,0,0.75)",
        color: "#fff",
        padding: "6px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 700,
    },
    lockOverlay: {
        position: "absolute",
        inset: 0,
        background: "rgba(0,0,0,0.55)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 14,
    },
    lockBox: {
        width: "100%",
        maxWidth: 220,
        background: "rgba(255,255,255,0.95)",
        borderRadius: 12,
        padding: 12,
        textAlign: "center",
    },
    lockTitle: { fontWeight: 900, fontSize: 14, marginBottom: 6 },
    lockText: { fontSize: 12, opacity: 0.9, marginBottom: 10 },

    cardBody: { padding: 12 },
    cardTopRow: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 10,
    },
    name: { fontWeight: 900, fontSize: 16, marginBottom: 4 },
    tagline: { fontSize: 13, opacity: 0.8 },

    linkButton: {
        textDecoration: "none",
        color: "#000",
        padding: "10px 14px",
        borderRadius: 10,
        border: "1px solid rgba(0,0,0,0.12)",
    },
    primaryButton: {
        textDecoration: "none",
        color: "#fff",
        background: "#000",
        padding: "10px 14px",
        borderRadius: 10,
        fontWeight: 800,
    },
    primaryButtonSmall: {
        textDecoration: "none",
        color: "#fff",
        background: "#000",
        padding: "8px 12px",
        borderRadius: 10,
        fontWeight: 800,
        display: "inline-block",
        fontSize: 12,
    },
    secondaryButtonSmall: {
        textDecoration: "none",
        color: "#000",
        background: "#eee",
        padding: "8px 12px",
        borderRadius: 10,
        fontWeight: 800,
        display: "inline-block",
        fontSize: 12,
    },

    footer: { marginTop: 24 },
    footerCard: {
        borderRadius: 14,
        padding: 16,
        background: "#111",
        color: "#fff",
    },
};