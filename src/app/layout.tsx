import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Digital Success Vision | Expert SEO Services for Small Businesses",
  description: "Get more customers from Google with SEO. We help small businesses in India and USA increase traffic, leads, and sales with simple, result-focused SEO strategies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
        />
      </head>
      <body className={`${inter.variable} ${outfit.variable}`}>
        <nav className="navbar">
          <div className="container">
            <div className="navbar-inner">
              <a href="/" className="logo">Digital Success Vision</a>
              <div className="nav-links">
                <a href="/" className="nav-link">Home</a>
                <a href="/about" className="nav-link">About</a>
                <a href="/blog" className="nav-link">Blog</a>
                <a href="/contact" className="nav-link">Contact</a>
                <a href="https://wa.me/918302830903" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem' }}>WhatsApp Us</a>
              </div>
            </div>
          </div>
        </nav>
        {children}
        <footer className="section" style={{ backgroundColor: 'var(--dark)', color: 'var(--white)', padding: '60px 0 30px' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', marginBottom: '40px' }}>
              <div>
                <h3 style={{ color: 'var(--white)' }}>Digital Success Vision</h3>
                <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>Helping small businesses grow online with simple and honest SEO solutions.</p>
              </div>
              <div>
                <h4 style={{ color: 'var(--white)', marginBottom: '1.5rem' }}>Quick Links</h4>
                <ul style={{ listStyle: 'none' }}>
                  <li style={{ marginBottom: '0.5rem' }}><a href="/" style={{ opacity: 0.8 }}>Home</a></li>
                  <li style={{ marginBottom: '0.5rem' }}><a href="/about" style={{ opacity: 0.8 }}>About</a></li>
                  <li style={{ marginBottom: '0.5rem' }}><a href="/blog" style={{ opacity: 0.8 }}>Blog</a></li>
                  <li style={{ marginBottom: '0.5rem' }}><a href="/contact" style={{ opacity: 0.8 }}>Contact</a></li>
                </ul>
              </div>
              <div>
                <h4 style={{ color: 'var(--white)', marginBottom: '1.5rem' }}>Contact Info</h4>
                <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                  <i className="fas fa-phone" style={{ marginRight: '10px' }}></i> +91 8302830903
                </p>
                <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                  <i className="fas fa-envelope" style={{ marginRight: '10px' }}></i> digitalsuccessvision@gmail.com
                </p>
                <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
                  <i className="fas fa-map-marker-alt" style={{ marginRight: '10px' }}></i> Kherla, Pilani, Rajasthan, India
                </p>
              </div>
            </div>
            <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '20px', textAlign: 'center' }}>
              <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>&copy; 2026 Digital Success Vision. All rights reserved.</p>
            </div>
          </div>
        </footer>
        <a href="https://wa.me/918302830903" className="whatsapp-float" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 448 512" width="24" height="24">
            <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18.1-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18.1-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.4-8.6-44.6-27.6-16.5-14.7-27.6-32.8-30.8-38.4-3.2-5.6-.3-8.6 2.5-11.4 2.5-2.5 5.5-6.5 8.3-9.7 2.8-3.2 3.7-5.6 5.5-9.3 1.9-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.3 5.7 23.6 9.2 31.7 11.7 13.3 4.2 25.5 3.6 35.2 2.2 10.8-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
          </svg>
        </a>
      </body>
    </html>
  );
}
