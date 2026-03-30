import Image from "next/image";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="section" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)', position: 'relative', overflow: 'hidden' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '40px', flexWrap: 'wrap' }}>
            <div style={{ flex: '1', minWidth: '300px' }}>
              <h1>Get More <span style={{ color: 'var(--primary)' }}>Customers</span> from Google with SEO</h1>
              <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
                We help small businesses increase traffic, leads, and sales. Simple, effective, and results-focused.
              </p>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <a href="https://wa.me/918302830903" className="btn btn-accent">Get Free SEO Consultation</a>
                <a href="/about" className="btn btn-primary" style={{ backgroundColor: 'transparent', border: '2px solid var(--primary)', color: 'var(--primary)' }}>Learn More</a>
              </div>
            </div>
            <div style={{ flex: '1', minWidth: '300px', textAlign: 'center' }}>
              <div className="glass-card" style={{ padding: '40px', display: 'inline-block' }}>
                <div style={{ fontSize: '3rem', color: 'var(--accent)', fontWeight: 'bold' }}>🚀 10X</div>
                <p style={{ fontWeight: '600' }}>Average Growth in Traffic</p>
                <div style={{ height: '4px', background: 'var(--primary)', width: '60%', margin: '1rem auto' }}></div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Real Results for Small Businesses</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="section" style={{ backgroundColor: 'var(--white)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2>Are You Facing These Problems?</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="glass-card" style={{ border: 'none', backgroundColor: '#fef2f2', textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📉</div>
              <h3>Not Getting Traffic</h3>
              <p>People aren't visiting your website because they don't know it exists.</p>
            </div>
            <div className="glass-card" style={{ border: 'none', backgroundColor: '#fefce8', textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🔎</div>
              <h3>Not Ranking on Google</h3>
              <p>Your competitors are on page 1, while your business is hidden on page 5.</p>
            </div>
            <div className="glass-card" style={{ border: 'none', backgroundColor: '#f0f9ff', textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🚫</div>
              <h3>No Leads or Customers</h3>
              <p>Even if you have a website, it's not bringing in new business or sales.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="section">
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '60px', flexWrap: 'wrap-reverse' }}>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <div style={{ fontSize: '4rem', opacity: 0.1, position: 'absolute', transform: 'translateY(-40px)' }}>SOLUTION</div>
            <h2 style={{ position: 'relative' }}>How SEO Solves Your Problem</h2>
            <p>SEO (Search Engine Optimization) is like a 24/7 salesman for your business. It tells Google that your website is the best answer to what people are searching for.</p>
            <ul style={{ listStyle: 'none', marginTop: '1.5rem' }}>
              <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                <span style={{ color: 'var(--primary)', marginRight: '15px', fontSize: '1.5rem' }}>✓</span>
                <span>It brings people who are <strong>actively looking</strong> for your services.</span>
              </li>
              <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                <span style={{ color: 'var(--primary)', marginRight: '15px', fontSize: '1.5rem' }}>✓</span>
                <span>It builds <strong>trust and authority</strong> for your brand.</span>
              </li>
              <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                <span style={{ color: 'var(--primary)', marginRight: '15px', fontSize: '1.5rem' }}>✓</span>
                <span>It gives you a <strong>long-term flow</strong> of customers without daily ad costs.</span>
              </li>
            </ul>
          </div>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <div className="glass-card" style={{ background: 'var(--primary)', color: 'white' }}>
              <h3 style={{ color: 'white' }}>Simple Explanation</h3>
              <p style={{ color: 'rgba(255,255,255,0.9)' }}>Imagine your business is a shop in a busy city. SEO is like putting a big, bright sign on the main road that points directly to your door.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="section" style={{ backgroundColor: 'var(--white)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2>What We Do for You</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>We handle everything to make sure your business grows on Google.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            <div className="glass-card" style={{ transition: 'box-shadow 0.3s' }}>
              <div style={{ width: '50px', height: '50px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.25rem' }}>01</div>
              <h3>SEO Audit</h3>
              <p>We find out why your website isn't ranking. We look at technical issues, speed, and keywords.</p>
            </div>
            <div className="glass-card">
              <div style={{ width: '50px', height: '50px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.25rem' }}>02</div>
              <h3>Website Optimization</h3>
              <p>We fix all the "errors" on your site so Google likes it more. We improve your content and structure.</p>
            </div>
            <div className="glass-card">
              <div style={{ width: '50px', height: '50px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.25rem' }}>03</div>
              <h3>Google Ranking</h3>
              <p>We use proven, safe strategies to move your website to the first page of Google searches.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2>Our Simple 3-Step Process</h2>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '30px', position: 'relative' }}>
            <div style={{ flex: '1', minWidth: '250px', textAlign: 'center' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '40px', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', margin: '0 auto 1.5rem' }}>Step 1</div>
              <h3>Analyze Website</h3>
              <p>We check your current status and competitors.</p>
            </div>
            <div style={{ flex: '1', minWidth: '250px', textAlign: 'center' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '40px', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', margin: '0 auto 1.5rem' }}>Step 2</div>
              <h3>Optimize SEO</h3>
              <p>We fix technical issues and update your content.</p>
            </div>
            <div style={{ flex: '1', minWidth: '250px', textAlign: 'center' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '40px', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', margin: '0 auto 1.5rem' }}>Step 3</div>
              <h3>Improve Rankings</h3>
              <p>Watch your website climb to page 1.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section" style={{ backgroundColor: 'var(--white)' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>Common Questions</h2>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <details className="glass-card" style={{ marginBottom: '1rem', cursor: 'pointer' }}>
              <summary style={{ fontWeight: '600', padding: '0.5rem 0' }}>How long does SEO take?</summary>
              <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>SEO is a marathon, not a sprint. Usually, it takes 3 to 6 months to see significant results, but once you start ranking, the growth is long-lasting.</p>
            </details>
            <details className="glass-card" style={{ marginBottom: '1rem', cursor: 'pointer' }}>
              <summary style={{ fontWeight: '600', padding: '0.5rem 0' }}>Is SEO worth it?</summary>
              <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Yes! SEO is one of the highest ROIs in digital marketing because it brings customers who are already searching for what you offer.</p>
            </details>
            <details className="glass-card" style={{ marginBottom: '1rem', cursor: 'pointer' }}>
              <summary style={{ fontWeight: '600', padding: '0.5rem 0' }}>Do you guarantee results?</summary>
              <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>No one can "guarantee" page 1 on Google because Google changes daily. However, we have a proven track record of improving rankings for dozens of small businesses.</p>
            </details>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ background: 'var(--dark)', color: 'white', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: 'white' }}>Ready to Grow Your Business?</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.25rem', marginBottom: '2.5rem' }}>Let's talk about how we can get you more customers from Google.</p>
          <a href="https://wa.me/918302830903" className="btn btn-accent" style={{ padding: '1.25rem 3rem', fontSize: '1.2rem' }}>Get Free SEO Consultation</a>
        </div>
      </section>
    </main>
  );
}
