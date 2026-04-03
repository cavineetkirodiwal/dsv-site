import fs from 'fs';
import path from 'path';

type Post = {
  title: string;
  desc: string;
  date: string;
  tag: string;
};

export default function Blog() {
  const filePath = path.join(process.cwd(), 'src', 'data', 'blogs.json');

  let posts: Post[] = [];

  try {
    const fileData = fs.readFileSync(filePath, 'utf8');
    posts = JSON.parse(fileData) as Post[];

    // safety check
    if (!Array.isArray(posts)) posts = [];
  } catch (err) {
    console.error("Error reading blogs.json:", err);
    posts = [
      {
        title: "5 Simple SEO Tips for Small Business Owners",
        desc: "Start ranking on Google with these easy-to-follow steps.",
        date: "Mar 20, 2026",
        tag: "SEO Tips"
      }
    ];
  }

  return (
    <main>
      <section className="section" style={{ background: 'var(--primary)', color: 'white', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ color: 'white' }}>SEO Blog & Guides</h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', maxWidth: '800px', margin: '1rem auto' }}>
            Learn how to grow your business online with our simple SEO articles.
          </p>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: '#f1f5f9' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '40px'
            }}
          >
            {posts.map((post: Post, idx: number) => (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '0',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <div
                  style={{
                    height: '200px',
                    background: 'var(--dark)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '3rem'
                  }}
                >
                  {idx === 0 ? '📝' : idx === 1 ? '🔍' : '⚡'}
                </div>

                <div style={{ padding: '2rem' }}>
                  <div
                    style={{
                      textTransform: 'uppercase',
                      fontSize: '0.8rem',
                      fontWeight: 'bold',
                      color: 'var(--primary)',
                      marginBottom: '0.5rem'
                    }}
                  >
                    {post.tag}
                  </div>

                  <h3>{post.title}</h3>

                  <p style={{ color: 'var(--text-muted)' }}>
                    {post.desc}
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginTop: '1.5rem',
                      paddingTop: '1.5rem',
                      borderTop: '1px solid rgba(0,0,0,0.05)'
                    }}
                  >
                    <span style={{ fontSize: '0.9rem', opacity: 0.6 }}>
                      {post.date}
                    </span>

                    <a href="#" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>
                      Read More →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: 'white', textAlign: 'center' }}>
        <div className="container">
          <h2>Need Personal Advice for Your Business?</h2>
          <div style={{ marginTop: '2.5rem' }}>
            <a href="https://wa.me/918302830903" className="btn btn-accent">
              Get a Free Website Audit
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}