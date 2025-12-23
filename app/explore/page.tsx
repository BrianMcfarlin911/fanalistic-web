"use client";

import { useMemo, useState } from "react";

type Creator = {
	slug: string;
	name: string;
	tagline: string;
	avatarUrl?: string;
	coverUrl?: string;
	category?: string;
};

const MOCK_CREATORS: Creator[] = [
	{
		slug: "luna",
		name: "Luna",
		tagline: "Luxury • Calm • High taste",
		category: "Luxury",
		coverUrl:
			"https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=1400&q=80",
	},
	{
		slug: "nova",
		name: "Nova",
		tagline: "Glam • Confident • Nightlife",
		category: "Glam",
		coverUrl:
			"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80",
	},
	{
		slug: "ivy",
		name: "Ivy",
		tagline: "Cute • Cozy • Girl-next-door",
		category: "Cute",
		coverUrl:
			"https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1400&q=80",
	},
	{
		slug: "aria",
		name: "Aria",
		tagline: "Alt • Bold • Edge",
		category: "Alt",
		coverUrl:
			"https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?auto=format&fit=crop&w=1400&q=80",
	},
	{
		slug: "mila",
		name: "Mila",
		tagline: "Fit • Energetic • Sunshine",
		category: "Fitness",
		coverUrl:
			"https://images.unsplash.com/photo-1524503033411-f7a2fe8c7f55?auto=format&fit=crop&w=1400&q=80",
	},
	{
		slug: "sage",
		name: "Sage",
		tagline: "Nerdy • Sweet • Smart",
		category: "Cozy",
		coverUrl:
			"https://images.unsplash.com/photo-1524502397800-2eeaad7c3fe5?auto=format&fit=crop&w=1400&q=80",
	},
];

export default function ExplorePage() {
	const [q, setQ] = useState("");

	const creators = useMemo(() => {
		const query = q.trim().toLowerCase();
		if (!query) return MOCK_CREATORS;
		return MOCK_CREATORS.filter(
			(c) =>
				c.name.toLowerCase().includes(query) ||
				(c.tagline ?? "").toLowerCase().includes(query) ||
				(c.category ?? "").toLowerCase().includes(query)
		);
	}, [q]);

	return (
		<main style={styles.page}>
			<header style={styles.header}>
				<div>
					<div style={styles.kicker}>Explore</div>
					<h1 style={styles.h1}>Discover creators</h1>
					<p style={styles.sub}>
						Browse creator previews. Not ready to subscribe? Unlock the Girl Gallery for{" "}
						<strong>$5 / 30 days</strong>.
					</p>
				</div>

				<div style={styles.headerActions}>
					<a href="/" style={styles.linkBtn}>
						Home
					</a>
					<a href="/gallery" style={styles.linkBtn}>
						Girl Gallery
					</a>
					<a href="/unlock-gallery" style={styles.primaryBtn}>
						Unlock Gallery ($5)
					</a>
				</div>
			</header>

			<section style={styles.searchRow}>
				<input
					value={q}
					onChange={(e) => setQ(e.target.value)}
					placeholder="Search creators (name, vibe, category)…"
					style={styles.search}
				/>
			</section>

			<section style={styles.grid}>
				{creators.map((c) => (
					<article key={c.slug} style={styles.card}>
						<div style={styles.coverWrap}>
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img src={c.coverUrl} alt={c.name} style={styles.cover} />
							{c.category && <div style={styles.badge}>{c.category}</div>}
						</div>

						<div style={styles.cardBody}>
							<div>
								<div style={styles.name}>{c.name}</div>
								<div style={styles.tagline}>{c.tagline}</div>
							</div>

							<div style={styles.cardActions}>
								<a href={`/creator/${c.slug}`} style={styles.primaryBtnSmall}>
									View profile
								</a>
							</div>
						</div>
					</article>
				))}
			</section>

			<footer style={styles.footer}>
				<div style={styles.footerCard}>
					<div style={{ fontWeight: 900, fontSize: 16, marginBottom: 6 }}>
						Not ready to pick a creator yet?
					</div>
					<div style={{ opacity: 0.9, marginBottom: 12 }}>
						Get instant payoff with the Girl Gallery. Come back anytime for 30 days — and we’ll keep
						recommending creators.
					</div>
					<a href="/unlock-gallery" style={styles.primaryBtn}>
						Unlock Gallery ($5)
					</a>
				</div>
			</footer>
		</main>
	);
}

const styles: Record<string, React.CSSProperties> = {
	page: { padding: 28, fontFamily: "Arial, sans-serif", maxWidth: 1100, margin: "0 auto" },
	header: {
		display: "flex",
		justifyContent: "space-between",
		gap: 16,
		alignItems: "flex-start",
		marginBottom: 16,
	},
	kicker: { fontSize: 12, letterSpacing: 1.2, textTransform: "uppercase", opacity: 0.65 },
	h1: { fontSize: 34, margin: "6px 0 8px 0" },
	sub: { margin: 0, opacity: 0.85, maxWidth: 640 },

	headerActions: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" },
	linkBtn: {
		textDecoration: "none",
		color: "#000",
		padding: "10px 14px",
		borderRadius: 10,
		border: "1px solid rgba(0,0,0,0.12)",
		fontWeight: 700,
	},
	primaryBtn: {
		textDecoration: "none",
		color: "#fff",
		background: "#000",
		padding: "10px 14px",
		borderRadius: 10,
		fontWeight: 900,
	},

	searchRow: { margin: "14px 0 18px 0" },
	search: {
		width: "100%",
		padding: "12px 14px",
		borderRadius: 12,
		border: "1px solid rgba(0,0,0,0.15)",
		fontSize: 14,
		outline: "none",
	},

	grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 },
	card: {
		border: "1px solid rgba(0,0,0,0.10)",
		borderRadius: 14,
		overflow: "hidden",
		background: "#fff",
	},
	coverWrap: { position: "relative", height: 180, width: "100%" },
	cover: { width: "100%", height: "100%", objectFit: "cover", display: "block" },
	badge: {
		position: "absolute",
		top: 12,
		left: 12,
		background: "rgba(0,0,0,0.75)",
		color: "#fff",
		padding: "6px 10px",
		borderRadius: 999,
		fontSize: 12,
		fontWeight: 800,
	},
	cardBody: { padding: 12, display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" },
	name: { fontWeight: 900, fontSize: 16, marginBottom: 4 },
	tagline: { fontSize: 13, opacity: 0.8 },
	cardActions: { display: "flex", gap: 8, alignItems: "center" },
	primaryBtnSmall: {
		textDecoration: "none",
		color: "#fff",
		background: "#000",
		padding: "10px 12px",
		borderRadius: 10,
		fontWeight: 900,
		fontSize: 13,
		whiteSpace: "nowrap",
	},

	footer: { marginTop: 22 },
	footerCard: { borderRadius: 14, padding: 16, background: "#111", color: "#fff" },
};

