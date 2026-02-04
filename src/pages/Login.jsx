import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Phone, ArrowRight, Loader2, AlertCircle, Fingerprint } from 'lucide-react'

export default function Login() {
  const navigate = useNavigate()
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState(1) // 1: phone, 2: otp
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSendOTP = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Check if this phone has any registered vehicles
    setTimeout(() => {
      let found = false
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (key.startsWith('qr_')) {
          const data = JSON.parse(localStorage.getItem(key))
          if (data.activated && data.owner?.phone?.replace(/\s/g, '') === phone.replace(/\s/g, '')) {
            found = true
            break
          }
        }
      }

      if (!found) {
        setError('No vehicle registered with this number. Please activate your QR first.')
        setLoading(false)
        return
      }

      // In production: Send actual OTP via SMS
      setLoading(false)
      setStep(2)
    }, 1000)
  }

  const handleVerifyOTP = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // In production: Verify OTP with backend
    setTimeout(() => {
      // For demo, accept any 4-digit OTP
      if (otp.length === 4) {
        // Store logged in user
        localStorage.setItem('loggedInPhone', phone)
        setLoading(false)
        navigate('/account')
      } else {
        setError('Invalid OTP. Please try again.')
        setLoading(false)
      }
    }, 1000)
  }

  return (
    <div className="login-page">
      {/* Navigation */}
      <nav className="nav">
        <div className="container nav-content">
          <Link to="/" className="logo">
            <div className="logo-icon">
              <Fingerprint size={26} />
            </div>
            <span className="bebas logo-text">CARTAP</span>
          </Link>
        </div>
      </nav>

      <div className="login-container">
        <div className="container">
          <div className="login-card animate-fade-in">
            {step === 1 ? (
              <>
                <div className="login-header">
                  <h1 className="bebas">LOGIN TO YOUR ACCOUNT</h1>
                  <p>Enter the phone number you used to activate your QR code</p>
                </div>

                {error && (
                  <div className="error-message">
                    <AlertCircle size={18} />
                    <span>{error}</span>
                  </div>
                )}

                <form onSubmit={handleSendOTP}>
                  <div className="input-group">
                    <label>
                      <Phone size={14} style={{ display: 'inline', marginRight: '6px' }} />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-large" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 size={20} className="spin" />
                        Sending OTP...
                      </>
                    ) : (
                      <>
                        Send OTP
                        <ArrowRight size={20} />
                      </>
                    )}
                  </button>
                </form>

                <div className="login-footer">
                  <p>Don't have a CarTap QR yet?</p>
                  <Link to="/#how-it-works">Learn how to get one →</Link>
                </div>
              </>
            ) : (
              <>
                <div className="login-header">
                  <h1 className="bebas">VERIFY OTP</h1>
                  <p>Enter the 4-digit code sent to {phone}</p>
                </div>

                {error && (
                  <div className="error-message">
                    <AlertCircle size={18} />
                    <span>{error}</span>
                  </div>
                )}

                <form onSubmit={handleVerifyOTP}>
                  <div className="input-group">
                    <label>OTP Code</label>
                    <input
                      type="text"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder="••••"
                      maxLength={4}
                      className="otp-input"
                      autoFocus
                    />
                    <span className="input-hint">For demo, enter any 4 digits</span>
                  </div>
                  <button type="submit" className="btn btn-primary btn-large" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 size={20} className="spin" />
                        Verifying...
                      </>
                    ) : (
                      <>
                        Verify & Login
                        <ArrowRight size={20} />
                      </>
                    )}
                  </button>
                </form>

                <button className="back-btn" onClick={() => { setStep(1); setOtp(''); setError(''); }}>
                  ← Change phone number
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .login-page {
          min-height: 100vh;
          background: var(--bg-dark);
        }

        .nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          padding: 1rem 0;
          background: rgba(10, 10, 10, 0.9);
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

        .logo-text {
          font-size: 1.75rem;
          letter-spacing: 3px;
        }

        .login-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6rem 1rem 2rem;
        }

        .login-card {
          width: 100%;
          max-width: 420px;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 24px;
          padding: 2.5rem;
        }

        .login-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .login-header h1 {
          font-size: 1.75rem;
          letter-spacing: 2px;
          margin-bottom: 0.5rem;
        }

        .login-header p {
          color: var(--text-secondary);
          font-size: 0.9375rem;
        }

        .error-message {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: 12px;
          margin-bottom: 1.5rem;
          color: var(--accent-emergency);
          font-size: 0.875rem;
        }

        .login-card form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .otp-input {
          font-size: 2rem !important;
          text-align: center;
          letter-spacing: 1rem;
          font-family: 'Bebas Neue', sans-serif;
        }

        .login-footer {
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-color);
          text-align: center;
        }

        .login-footer p {
          color: var(--text-muted);
          font-size: 0.875rem;
          margin-bottom: 0.5rem;
        }

        .login-footer a {
          color: var(--accent-primary);
          text-decoration: none;
          font-size: 0.9375rem;
        }

        .login-footer a:hover {
          text-decoration: underline;
        }

        .back-btn {
          display: block;
          width: 100%;
          margin-top: 1.5rem;
          padding: 0.75rem;
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: 0.9375rem;
          cursor: pointer;
          font-family: inherit;
        }

        .back-btn:hover {
          color: var(--accent-primary);
        }

        .spin {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
