import { Link } from 'react-router-dom'
import { Car, QrCode, Phone, Shield, Users, ChevronRight, AlertTriangle, EyeOff, Lock, User, Fingerprint } from 'lucide-react'

export default function Home() {
  return (
    <div className="home">
      {/* Navigation */}
      <nav className="nav">
        <div className="container nav-content">
          <Link to="/" className="logo">
            <div className="logo-icon">
              <Fingerprint size={26} />
            </div>
            <span className="bebas logo-text">CARTAP</span>
          </Link>
          <div className="nav-links">
            <Link to="/contact/demo123" className="nav-link">See Demo</Link>
            <Link to="/login" className="btn btn-primary">
              <User size={18} />
              Login
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-grid"></div>
          <div className="hero-glow"></div>
        </div>
        <div className="container hero-content">
          <div className="hero-badge animate-fade-in">
            <Lock size={14} />
            <span>Privacy First</span>
          </div>
          <h1 className="bebas hero-title animate-fade-in animate-delay-1">
            ONE TAP AWAY<br />
            <span className="text-gradient">FROM THE OWNER.</span>
          </h1>
          <p className="hero-subtitle animate-fade-in animate-delay-2">
            Smart QR stickers for vehicles. Anyone can scan and contact you - 
            without seeing your phone number or personal details. Perfect for 
            parking issues, emergencies, and roadside help.
          </p>
          <div className="hero-cta animate-fade-in animate-delay-3">
            <Link to="/contact/demo123" className="btn btn-primary btn-large">
              See How It Works
              <ChevronRight size={20} />
            </Link>
            <a href="#how-it-works" className="btn btn-secondary btn-large">
              Learn More
            </a>
          </div>
          <div className="hero-features animate-fade-in animate-delay-4">
            <div className="hero-feature">
              <EyeOff size={18} />
              <span>Masked Phone Numbers</span>
            </div>
            <div className="hero-feature">
              <Shield size={18} />
              <span>Hidden Vehicle Details</span>
            </div>
            <div className="hero-feature">
              <AlertTriangle size={18} />
              <span>Emergency SOS</span>
            </div>
          </div>
        </div>
        <div className="hero-visual animate-fade-in animate-delay-5">
          <div className="qr-mockup">
            <QrCode size={180} strokeWidth={1} />
            <div className="qr-pulse"></div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works" id="how-it-works">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Simple & Secure</span>
            <h2 className="bebas section-title">HOW IT WORKS</h2>
          </div>
          <div className="steps-grid">
            <div className="step-card animate-fade-in">
              <div className="step-number bebas">01</div>
              <div className="step-icon">
                <QrCode size={32} />
              </div>
              <h3>Get Your CarTap Sticker</h3>
              <p>Purchase a CarTap QR sticker from our partner stores or online.</p>
            </div>
            <div className="step-connector">
              <ChevronRight size={24} />
            </div>
            <div className="step-card animate-fade-in animate-delay-1">
              <div className="step-number bebas">02</div>
              <div className="step-icon">
                <Users size={32} />
              </div>
              <h3>Activate & Register</h3>
              <p>Scan your QR code, enter your details. Your info stays private and encrypted.</p>
            </div>
            <div className="step-connector">
              <ChevronRight size={24} />
            </div>
            <div className="step-card animate-fade-in animate-delay-2">
              <div className="step-number bebas">03</div>
              <div className="step-icon">
                <Phone size={32} />
              </div>
              <h3>Get Contacted Safely</h3>
              <p>Anyone who scans can call or message you - without seeing your real number.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Features */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Security Built-In</span>
            <h2 className="bebas section-title">YOUR PRIVACY, PROTECTED</h2>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <EyeOff size={28} />
              </div>
              <h3>Masked Phone Numbers</h3>
              <p>Callers connect through our secure relay. Your actual phone number is never revealed.</p>
            </div>
            <div className="feature-card featured">
              <div className="feature-icon">
                <Shield size={28} />
              </div>
              <h3>Hidden Vehicle Details</h3>
              <p>Only the last 4 digits of your vehicle number are shown. Full details stay private.</p>
              <div className="feature-badge">Key Feature</div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <AlertTriangle size={28} />
              </div>
              <h3>Emergency SOS</h3>
              <p>One-tap emergency calling for accidents or urgent situations. Safety first, always.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What People See */}
      <section className="preview-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Privacy in Action</span>
            <h2 className="bebas section-title">WHAT OTHERS SEE</h2>
          </div>
          <div className="preview-comparison">
            <div className="preview-card bad">
              <h4>❌ Without CarTap</h4>
              <div className="preview-content">
                <div className="preview-row">
                  <span>Vehicle</span>
                  <strong>MH 01 AB 1234</strong>
                </div>
                <div className="preview-row">
                  <span>Phone</span>
                  <strong>+91 98765 43210</strong>
                </div>
                <div className="preview-row">
                  <span>Name</span>
                  <strong>Rahul Sharma</strong>
                </div>
              </div>
              <p className="preview-note">Your full details exposed on a simple sticker</p>
            </div>
            <div className="preview-card good">
              <h4>✓ With CarTap</h4>
              <div className="preview-content">
                <div className="preview-row">
                  <span>Vehicle</span>
                  <strong>•• •• •• 1234</strong>
                </div>
                <div className="preview-row">
                  <span>Phone</span>
                  <strong className="masked">Anonymous Call</strong>
                </div>
                <div className="preview-row">
                  <span>Name</span>
                  <strong>Registered User</strong>
                </div>
              </div>
              <p className="preview-note">Connect without compromising privacy</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-content">
              <h2 className="bebas cta-title">ALREADY HAVE A CARTAP QR?</h2>
              <p>Login to your account to view and manage your vehicle details, download your QR code, or update your contact information.</p>
              <Link to="/login" className="btn btn-primary btn-large">
                Login to My Account
                <ChevronRight size={20} />
              </Link>
            </div>
            <div className="cta-visual">
              <Car size={120} strokeWidth={0.5} />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <Link to="/" className="logo">
              <div className="logo-icon small">
                <Fingerprint size={20} />
              </div>
              <span className="bebas logo-text">CARTAP</span>
            </Link>
            <p>One tap away from the owner.</p>
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <h4>Product</h4>
              <Link to="/contact/demo123">Demo</Link>
              <a href="#how-it-works">How it works</a>
              <a href="#">Where to buy</a>
            </div>
            <div className="footer-col">
              <h4>Account</h4>
              <Link to="/login">Login</Link>
              <a href="#">Help Center</a>
              <a href="#">Contact Us</a>
            </div>
            <div className="footer-col">
              <h4>Legal</h4>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Refund Policy</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container">
            <p>© 2026 CarTap. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style>{`
        .nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          padding: 1rem 0;
          background: rgba(10, 10, 10, 0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-color);
        }

        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
          color: var(--text-primary);
        }

        .logo-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--gradient-hero);
          border-radius: 12px;
          color: var(--bg-dark);
        }

        .logo-icon.small {
          width: 40px;
          height: 40px;
          border-radius: 10px;
        }

        .logo-text {
          font-size: 1.75rem;
          letter-spacing: 3px;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .nav-link {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.9375rem;
          transition: color 0.3s ease;
        }

        .nav-link:hover {
          color: var(--accent-primary);
        }

        /* Hero */
        .hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          padding: 8rem 0 4rem;
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .hero-grid {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(255, 107, 53, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 107, 53, 0.03) 1px, transparent 1px);
          background-size: 60px 60px;
        }

        .hero-glow {
          position: absolute;
          top: -50%;
          right: -20%;
          width: 80%;
          height: 150%;
          background: radial-gradient(ellipse, rgba(255, 107, 53, 0.15) 0%, transparent 60%);
        }

        .hero-content {
          position: relative;
          z-index: 1;
          max-width: 800px;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: rgba(255, 107, 53, 0.1);
          border: 1px solid rgba(255, 107, 53, 0.3);
          border-radius: 100px;
          font-size: 0.875rem;
          color: var(--accent-primary);
          margin-bottom: 1.5rem;
        }

        .hero-title {
          font-size: clamp(3rem, 10vw, 6rem);
          line-height: 1;
          letter-spacing: 2px;
          margin-bottom: 1.5rem;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--text-secondary);
          max-width: 600px;
          margin-bottom: 2.5rem;
        }

        .hero-cta {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 3rem;
        }

        .hero-features {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .hero-feature {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-muted);
          font-size: 0.9375rem;
        }

        .hero-feature svg {
          color: var(--accent-primary);
        }

        .hero-visual {
          position: absolute;
          right: 5%;
          top: 50%;
          transform: translateY(-50%);
          z-index: 0;
          opacity: 0.5;
        }

        .qr-mockup {
          position: relative;
          color: var(--accent-primary);
          animation: float 4s ease-in-out infinite;
        }

        .qr-pulse {
          position: absolute;
          inset: -20px;
          border: 2px solid var(--accent-primary);
          border-radius: 20px;
          animation: pulse 2s ease-in-out infinite;
          opacity: 0.3;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.1); opacity: 0.1; }
        }

        /* How It Works */
        .how-it-works {
          padding: 6rem 0;
          background: var(--bg-card);
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-tag {
          display: inline-block;
          padding: 0.5rem 1rem;
          background: rgba(255, 107, 53, 0.1);
          border-radius: 100px;
          font-size: 0.875rem;
          color: var(--accent-primary);
          margin-bottom: 1rem;
        }

        .section-title {
          font-size: clamp(2.5rem, 6vw, 4rem);
          letter-spacing: 2px;
        }

        .steps-grid {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .step-card {
          background: var(--bg-elevated);
          border: 1px solid var(--border-color);
          border-radius: 24px;
          padding: 2.5rem;
          text-align: center;
          max-width: 280px;
          position: relative;
          transition: all 0.3s ease;
        }

        .step-card:hover {
          border-color: var(--accent-primary);
          transform: translateY(-8px);
        }

        .step-number {
          position: absolute;
          top: -1rem;
          left: 50%;
          transform: translateX(-50%);
          font-size: 1.25rem;
          background: var(--gradient-hero);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .step-icon {
          width: 72px;
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 107, 53, 0.1);
          border-radius: 20px;
          margin: 0 auto 1.5rem;
          color: var(--accent-primary);
        }

        .step-card h3 {
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
        }

        .step-card p {
          color: var(--text-secondary);
          font-size: 0.9375rem;
        }

        .step-connector {
          color: var(--accent-primary);
          opacity: 0.5;
        }

        /* Features */
        .features {
          padding: 6rem 0;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .feature-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 24px;
          padding: 2.5rem;
          position: relative;
          transition: all 0.3s ease;
        }

        .feature-card:hover {
          border-color: var(--accent-primary);
        }

        .feature-card.featured {
          background: linear-gradient(135deg, rgba(255, 107, 53, 0.1) 0%, rgba(247, 201, 72, 0.05) 100%);
          border-color: rgba(255, 107, 53, 0.3);
        }

        .feature-icon {
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-elevated);
          border-radius: 16px;
          margin-bottom: 1.5rem;
          color: var(--accent-primary);
        }

        .feature-card h3 {
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
        }

        .feature-card p {
          color: var(--text-secondary);
        }

        .feature-badge {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          padding: 0.375rem 0.75rem;
          background: var(--gradient-hero);
          border-radius: 100px;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--bg-dark);
        }

        /* Preview Section */
        .preview-section {
          padding: 6rem 0;
          background: var(--bg-card);
        }

        .preview-comparison {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          max-width: 800px;
          margin: 0 auto;
        }

        .preview-card {
          background: var(--bg-elevated);
          border-radius: 20px;
          padding: 2rem;
        }

        .preview-card.bad {
          border: 1px solid var(--accent-emergency);
          opacity: 0.7;
        }

        .preview-card.good {
          border: 2px solid #22c55e;
        }

        .preview-card h4 {
          font-size: 1rem;
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .preview-content {
          background: var(--bg-dark);
          border-radius: 12px;
          padding: 1rem;
          margin-bottom: 1rem;
        }

        .preview-row {
          display: flex;
          justify-content: space-between;
          padding: 0.75rem 0;
          border-bottom: 1px solid var(--border-color);
        }

        .preview-row:last-child {
          border-bottom: none;
        }

        .preview-row span {
          color: var(--text-muted);
          font-size: 0.875rem;
        }

        .preview-row strong {
          font-size: 0.9375rem;
        }

        .preview-row strong.masked {
          color: #22c55e;
        }

        .preview-note {
          text-align: center;
          font-size: 0.8125rem;
          color: var(--text-muted);
          margin: 0;
        }

        /* CTA */
        .cta-section {
          padding: 4rem 0;
        }

        .cta-card {
          background: linear-gradient(135deg, var(--bg-card) 0%, var(--bg-elevated) 100%);
          border: 1px solid var(--border-color);
          border-radius: 32px;
          padding: 4rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative;
          overflow: hidden;
        }

        .cta-content {
          max-width: 500px;
          position: relative;
          z-index: 1;
        }

        .cta-title {
          font-size: clamp(2rem, 5vw, 3rem);
          letter-spacing: 2px;
          margin-bottom: 1rem;
        }

        .cta-content p {
          color: var(--text-secondary);
          margin-bottom: 2rem;
        }

        .cta-visual {
          color: var(--accent-primary);
          opacity: 0.2;
          position: absolute;
          right: 5%;
        }

        /* Footer */
        .footer {
          background: var(--bg-card);
          border-top: 1px solid var(--border-color);
          padding-top: 4rem;
        }

        .footer-content {
          display: flex;
          justify-content: space-between;
          gap: 3rem;
          flex-wrap: wrap;
          padding-bottom: 3rem;
        }

        .footer-brand {
          max-width: 300px;
        }

        .footer-brand p {
          color: var(--text-secondary);
          margin-top: 1rem;
        }

        .footer-links {
          display: flex;
          gap: 4rem;
        }

        .footer-col h4 {
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--text-muted);
          margin-bottom: 1rem;
        }

        .footer-col a {
          display: block;
          color: var(--text-secondary);
          text-decoration: none;
          padding: 0.375rem 0;
          transition: color 0.3s ease;
        }

        .footer-col a:hover {
          color: var(--accent-primary);
        }

        .footer-bottom {
          border-top: 1px solid var(--border-color);
          padding: 1.5rem 0;
        }

        .footer-bottom p {
          color: var(--text-muted);
          font-size: 0.875rem;
        }

        @media (max-width: 768px) {
          .hero-visual {
            display: none;
          }

          .step-connector {
            display: none;
          }

          .cta-card {
            padding: 2.5rem;
          }

          .footer-links {
            gap: 2rem;
          }

          .nav-link {
            display: none;
          }
        }
      `}</style>
    </div>
  )
}
