type Post = {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  visibility: "public" | "subscriber";
};

const MOCK_POSTS: Post[] = [
  {
    id: "p1",
    title: "Public Preview #1",
    caption: "A little preview to get to know the vibe.",
    imageUrl:
      "https://images.unsplash.com/photo-1524503033411-f7a2fe8c7f55?auto=format&fit=crop&w=1400&q=80",
    visibility: "public",
  },
  {
    id: "p2",
    title: "Public Preview #2",
    caption: "Public post — light tease, no commitment required.",
    imageUrl:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1400&q=80",
    visibility: "public",
  },
  {
    id: "p3",
    title: "Subscriber Post",
    caption: "Subscribers see the full set + ongoing drops.",
    imageUrl:
      "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?auto=format&fit=crop&w=1400&q=80",
    visibility: "subscriber",
  },
];

export default async function CreatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // TEMP: later comes from Supabase creators table
  const creatorName = slug.charAt(0).toUpperCase() + slug.slice(1);
  const tagline = "Public preview • Subscribe for ongoing drops";

  // TEMP: hardcoded until subscriptions are wired
  const isSubscribedToCreator = false;

  const publicPosts = MOCK_POSTS.filter((p) => p.visibility === "public");
  const subscriberPosts = MOCK_POSTS.filter((p) => p.visibility === "subscriber");

  return (
    <main style={styles.page}>
      <header style={styles.header}>
        <div>
          <a href="/explore" style={styles.backLink}>
            ← Back to Explore
          </a>
          <h1 style={styles.h1}>{creatorName}</h1>
          <div style={styles.tagline}>{tagline}</div>
        </div>

        <div style={styles.headerActions}>
          <a href="/gallery" style={styles.linkBtn}>
            Girl Gallery
          </a>
          <a href="/unlock-gallery" style={styles.linkBtn}>
            Unlock Gallery ($5)
          </a>
          <button style={styles.primaryBtn} disabled>
            Subscribe (Coming next)
          </button>
        </div>
      </header>

      <section style={styles.section}>
        <h2 style={styles.h2}>Public Preview</h2>
        <div style={styles.grid}>
          {publicPosts.map((p) => (
            <article key={p.id} style={styles.card}>
              <div style={styles.imageWrap}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.imageUrl} alt={p.title} style={styles.image} />
              </div>
              <div style={styles.cardBody}>
                <div style={styles.postTitle}>{p.title}</div>
                <div style={styles.caption}>{p.caption}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.h2}>Subscriber Content</h2>

        {!isSubscribedToCreator ? (
          <div style={styles.lockBox}>
            <div style={{ fontWeight: 900, marginBottom: 6 }}>
              Locked — subscribe to see more
            </div>
            <div style={{ opacity: 0.9, marginBottom: 12 }}>
              You’re seeing public previews. Subscriptions unlock the full feed and ongoing drops.
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button style={styles.primaryBtn} disabled>
                Subscribe (Coming next)
              </button>
              <a href="/unlock-gallery" style={styles.secondaryBtn}>
                Not ready? Unlock Gallery ($5)
              </a>
            </div>
          </div>
        ) : (
          <div style={styles.grid}>
            {subscriberPosts.map((p) => (
              <article key={p.id} style={styles.card}>
                <div style={styles.imageWrap}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.imageUrl} alt={p.title} style={styles.image} />
                </div>
                <div style={styles.cardBody}>
                  <div style={styles.postTitle}>{p.title}</div>
                  <div style={styles.caption}>{p.caption}</div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer style={styles.footer}>
        <div style={styles.footerCard}>
          <div style={{ fontWeight: 900, marginBottom: 6 }}>
            Want instant variety?
          </div>
          <div style={{ opacity: 0.9, marginBottom: 12 }}>
            Unlock the Girl Gallery for 30 days, then come back and subscribe when you find your favorite.
          </div>
          <a href="/unlock-gallery" style={styles.footerBtn}>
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
    marginBottom: 18,
  },
  backLink: { textDecoration: "none", opacity: 0.85 },
  h1: { fontSize: 34, margin: "10px 0 6px 0" },
  tagline: { opacity: 0.85 },

  headerActions: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" },
  linkBtn: {
    textDecoration: "none",
    color: "#000",
    padding: "10px 14px",
    borderRadius: 10,
    border: "1px solid rgba(0,0,0,0.12)",
    fontWeight: 800,
  },
  primaryBtn: {
    padding: "10px 14px",
    borderRadius: 10,
    background: "#000",
    color: "#fff",
    border: "none",
    fontWeight: 900,
    cursor: "not-allowed",
  },
  secondaryBtn: {
    textDecoration: "none",
    color: "#000",
    padding: "10px 14px",
    borderRadius: 10,
    background: "#eee",
    fontWeight: 900,
  },

  section: { marginTop: 18 },
  h2: { fontSize: 18, margin: "0 0 10px 0" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 },
  card: {
    border: "1px solid rgba(0,0,0,0.10)",
    borderRadius: 14,
    overflow: "hidden",
    background: "#fff",
  },
  imageWrap: { height: 220, width: "100%", position: "relative" },
  image: { width: "100%", height: "100%", objectFit: "cover", display: "block" },
  cardBody: { padding: 12 },
  postTitle: { fontWeight: 900, marginBottom: 6 },
  caption: { opacity: 0.85, fontSize: 13 },

  lockBox: {
    borderRadius: 14,
    padding: 16,
    border: "1px solid rgba(0,0,0,0.12)",
    background: "rgba(0,0,0,0.03)",
  },

  footer: { marginTop: 22 },
  footerCard: { borderRadius: 14, padding: 16, background: "#111", color: "#fff" },
  footerBtn: {
    display: "inline-block",
    textDecoration: "none",
    color: "#111",
    background: "#fff",
    padding: "10px 14px",
    borderRadius: 10,
    fontWeight: 900,
  },
};

