import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <main>
      <section className="section" style={{ background: 'var(--dark)', color: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'center' }}>
            <div>
              <h1 style={{ color: 'white' }}>Contact Us</h1>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.25rem', marginTop: '1.5rem' }}>We'd love to hear from you. Let's start growing your business together.</p>
              
              <div style={{ marginTop: '3rem' }}>
                <div style={{ display: 'flex', gap: '20px', marginBottom: '2rem' }}>
                  <div style={{ width: '50px', height: '50px', background: 'rgba(59, 130, 246, 0.2)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', color: 'var(--primary)' }}>
                    <i className="fas fa-phone"></i>
                  </div>
                  <div>
                    <h4 style={{ color: 'white', marginBottom: '0.25rem' }}>Phone</h4>
                    <p style={{ color: 'rgba(255,255,255,0.7)' }}>+91 8302830903</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '20px', marginBottom: '2rem' }}>
                  <div style={{ width: '50px', height: '50px', background: 'rgba(245, 158, 11, 0.2)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', color: 'var(--accent)' }}>
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div>
                    <h4 style={{ color: 'white', marginBottom: '0.25rem' }}>Email</h4>
                    <p style={{ color: 'rgba(255,255,255,0.7)' }}>digitalsuccessvision@gmail.com</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '20px' }}>
                  <div style={{ width: '50px', height: '50px', background: 'rgba(37, 211, 102, 0.2)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', color: '#25D366' }}>
                    <i className="fab fa-whatsapp"></i>
                  </div>
                  <div>
                    <h4 style={{ color: 'white', marginBottom: '0.25rem' }}>Location</h4>
                    <p style={{ color: 'rgba(255,255,255,0.7)' }}>Kherla, Pilani, Jhunjhunu, Rajasthan, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '3rem' }}>
              <h2 style={{ marginBottom: '2rem' }}>Send Us a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: 'var(--white)', textAlign: 'center' }}>
        <div className="container">
          <h2>Prefer Direct Talk?</h2>
          <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Click the button below to message us on WhatsApp immediately.</p>
          <div style={{ marginTop: '2.5rem' }}>
            <a href="https://wa.me/918302830903" className="btn btn-accent" style={{ background: '#25D366' }}>Message on WhatsApp</a>
          </div>
        </div>
      </section>
    </main>
  );
}
