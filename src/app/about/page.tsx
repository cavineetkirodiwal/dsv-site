export default function About() {
  return (
    <main>
      <section className="section" style={{ background: 'var(--dark)', color: 'white', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ color: 'white' }}>About Digital Success Vision</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '800px', margin: '1rem auto' }}>We are a team of SEO experts dedicated to helping small businesses grow where it matters most: Google.</p>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: 'var(--white)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'center' }}>
            <div>
              <h2>Our Mission</h2>
              <p>Our mission is simple: To provide <strong>affordable, honest, and high-quality SEO services</strong> to small businesses in India and the USA.</p>
              <p>We know that as a small business owner, you don't have time for technical jargon or complex charts. You want more customers. That's exactly what we focus on.</p>
            </div>
            <div className="glass-card">
              <h3>Why We Started</h3>
              <p>We started Digital Success Vision because we saw too many small businesses getting lost on the internet. They have great products, but no one can find them.</p>
              <p>We decided to change that by making SEO simple and accessible to everyone.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Our Values</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', marginTop: '3rem' }}>
            <div className="glass-card">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🤝</div>
              <h3>Honesty</h3>
              <p>We tell it like it is. No fake promises, just real work.</p>
            </div>
            <div className="glass-card">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📉</div>
              <h3>Results</h3>
              <p>If you don't grow, we haven't done our job.</p>
            </div>
            <div className="glass-card">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>💰</div>
              <h3>Affordability</h3>
              <p>Premium service at prices small businesses can actually afford.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: 'var(--white)', textAlign: 'center' }}>
        <div className="container">
          <h2>Ready to be Our Next Success Story?</h2>
          <div style={{ marginTop: '2.5rem' }}>
            <a href="https://wa.me/918302830903" className="btn btn-accent">Talk to Us on WhatsApp</a>
          </div>
        </div>
      </section>
    </main>
  );
}
