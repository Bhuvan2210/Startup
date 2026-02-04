import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Car, Check, User, Phone, Hash, Palette, Shield, Loader2, AlertCircle, Fingerprint } from 'lucide-react'

export default function Activate() {
  const { qrId } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [qrStatus, setQrStatus] = useState(null) // 'available', 'activated', 'invalid'
  const [step, setStep] = useState(1)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    vehicleNumber: '',
    vehicleType: 'car',
    vehicleColor: '',
  })

  useEffect(() => {
    // Check QR status
    setTimeout(() => {
      const stored = localStorage.getItem(`qr_${qrId}`)
      
      if (stored) {
        const data = JSON.parse(stored)
        if (data.activated) {
          setQrStatus('activated')
        } else {
          setQrStatus('available')
        }
      } else {
        // For demo, treat any QR as valid and available
        // In production, you'd validate against your database of generated QRs
        if (qrId && qrId.length >= 6) {
          setQrStatus('available')
        } else {
          setQrStatus('invalid')
        }
      }
      setLoading(false)
    }, 600)
  }, [qrId])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      // Store activated QR data
      const qrData = {
        qrId,
        activated: true,
        activatedAt: new Date().toISOString(),
        owner: {
          name: formData.name,
          phone: formData.phone, // In production, store securely
        },
        vehicle: {
          number: formData.vehicleNumber.toUpperCase(),
          type: formData.vehicleType,
          color: formData.vehicleColor,
          // Store masked version for display
          maskedNumber: maskVehicleNumber(formData.vehicleNumber),
        }
      }
      
      localStorage.setItem(`qr_${qrId}`, JSON.stringify(qrData))
      setSubmitting(false)
      setStep(2) // Success step
    }, 1500)
  }

  const maskVehicleNumber = (number) => {
    // Show only last 4 characters
    // e.g., "MH 01 AB 1234" -> "** ** ** 1234"
    const cleaned = number.replace(/\s/g, '').toUpperCase()
    if (cleaned.length <= 4) return cleaned
    const last4 = cleaned.slice(-4)
    return `•• •• •• ${last4}`
  }

  if (loading) {
    return (
      <div className="activate-page loading-state">
        <div className="loader">
          <Loader2 size={48} className="spin" />
          <p>Checking QR code...</p>
        </div>
        <style>{activateStyles}</style>
      </div>
    )
  }

  if (qrStatus === 'invalid') {
    return (
      <div className="activate-page error-state">
        <div className="error-card">
          <div className="error-icon">
            <AlertCircle size={48} />
          </div>
          <h1 className="bebas">INVALID QR CODE</h1>
          <p>This QR code is not recognized. Please make sure you're scanning an official CarTap QR code.</p>
          <Link to="/" className="btn btn-primary">
            Learn More About CarTap
          </Link>
        </div>
        <style>{activateStyles}</style>
      </div>
    )
  }

  if (qrStatus === 'activated') {
    // Redirect to contact page
    navigate(`/contact/${qrId}`, { replace: true })
    return null
  }

  return (
    <div className="activate-page">
      {/* Header */}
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

      <div className="activate-container">
        <div className="container">
          {step === 1 && (
            <div className="activate-card animate-fade-in">
              <div className="card-header">
                <div className="qr-badge">
                  <span className="qr-id bebas">{qrId}</span>
                  <span className="status-badge available">Available</span>
                </div>
                <h1 className="bebas">ACTIVATE YOUR CARTAP</h1>
                <p>Link this QR code to your vehicle. Once activated, anyone who scans it can contact you safely.</p>
              </div>

              <div className="privacy-notice">
                <Shield size={20} />
                <div>
                  <strong>Your privacy is protected</strong>
                  <p>Your phone number will be masked. Only last 4 digits of vehicle number will be shown.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="form-section">
                  <h3>Your Details</h3>
                  <div className="form-grid">
                    <div className="input-group">
                      <label>
                        <User size={14} style={{ display: 'inline', marginRight: '6px' }} />
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                      />
                    </div>
                    <div className="input-group">
                      <label>
                        <Phone size={14} style={{ display: 'inline', marginRight: '6px' }} />
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        required
                      />
                      <span className="input-hint">This will be masked for callers</span>
                    </div>
                  </div>
                </div>

                <div className="form-section">
                  <h3>Vehicle Details</h3>
                  <div className="form-grid">
                    <div className="input-group full-width">
                      <label>
                        <Hash size={14} style={{ display: 'inline', marginRight: '6px' }} />
                        Vehicle Number
                      </label>
                      <input
                        type="text"
                        name="vehicleNumber"
                        value={formData.vehicleNumber}
                        onChange={handleChange}
                        placeholder="MH 01 AB 1234"
                        required
                        style={{ textTransform: 'uppercase' }}
                      />
                      <span className="input-hint">Only last 4 digits will be visible to others</span>
                    </div>
                    <div className="input-group">
                      <label>
                        <Car size={14} style={{ display: 'inline', marginRight: '6px' }} />
                        Vehicle Type
                      </label>
                      <select
                        name="vehicleType"
                        value={formData.vehicleType}
                        onChange={handleChange}
                        required
                      >
                        <option value="car">Car</option>
                        <option value="bike">Bike</option>
                        <option value="scooter">Scooter</option>
                        <option value="truck">Truck</option>
                        <option value="auto">Auto</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="input-group">
                      <label>
                        <Palette size={14} style={{ display: 'inline', marginRight: '6px' }} />
                        Vehicle Color
                      </label>
                      <input
                        type="text"
                        name="vehicleColor"
                        value={formData.vehicleColor}
                        onChange={handleChange}
                        placeholder="White / Black / Silver"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary btn-large" disabled={submitting}>
                    {submitting ? (
                      <>
                        <Loader2 size={20} className="spin" />
                        Activating...
                      </>
                    ) : (
                      <>
                        <Check size={20} />
                        Activate My CarTap
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

          {step === 2 && (
            <div className="success-card animate-fade-in">
              <div className="success-icon">
                <Check size={48} />
              </div>
              <h1 className="bebas">CARTAP ACTIVATED!</h1>
              <p>Your QR code is now linked to your vehicle. Place the sticker on your dashboard where it's visible from outside.</p>
              
              <div className="preview-box">
                <h4>What others will see:</h4>
                <div className="preview-content">
                  <div className="preview-item">
                    <span className="preview-label">Vehicle</span>
                    <span className="preview-value">{maskVehicleNumber(formData.vehicleNumber)}</span>
                  </div>
                  <div className="preview-item">
                    <span className="preview-label">Type</span>
                    <span className="preview-value" style={{ textTransform: 'capitalize' }}>{formData.vehicleType}</span>
                  </div>
                  <div className="preview-item">
                    <span className="preview-label">Color</span>
                    <span className="preview-value">{formData.vehicleColor}</span>
                  </div>
                  <div className="preview-item">
                    <span className="preview-label">Contact</span>
                    <span className="preview-value masked">Anonymous Call/Message</span>
                  </div>
                </div>
              </div>

              <div className="success-actions">
                <Link to={`/contact/${qrId}`} className="btn btn-primary btn-large">
                  Preview Your Contact Page
                </Link>
                <Link to="/login" className="btn btn-secondary">
                  Login to Manage
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{activateStyles}</style>
    </div>
  )
}

const activateStyles = `
  .activate-page {
    min-height: 100vh;
    background: var(--bg-dark);
  }

  .loading-state,
  .error-state {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .loader {
    text-align: center;
    color: var(--text-secondary);
  }

  .spin {
    animation: spin 1s linear infinite;
    color: var(--accent-primary);
    margin-bottom: 1rem;
  }

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  .error-card {
    text-align: center;
    padding: 3rem;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 24px;
    max-width: 420px;
    margin: 0 1rem;
  }

  .error-icon {
    width: 80px;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(239, 68, 68, 0.1);
    border-radius: 50%;
    margin: 0 auto 1.5rem;
    color: var(--accent-emergency);
  }

  .error-card h1 {
    font-size: 1.75rem;
    letter-spacing: 2px;
    margin-bottom: 0.75rem;
  }

  .error-card p {
    color: var(--text-secondary);
    margin-bottom: 2rem;
  }

  /* Nav */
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

  .activate-container {
    padding: 7rem 0 3rem;
  }

  .activate-container .container {
    max-width: 600px;
  }

  /* Activate Card */
  .activate-card {
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 24px;
    padding: 2.5rem;
  }

  .card-header {
    text-align: center;
    margin-bottom: 2rem;
  }

  .qr-badge {
    display: inline-flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  .qr-id {
    font-size: 1.25rem;
    letter-spacing: 3px;
    color: var(--accent-primary);
    background: rgba(255, 107, 53, 0.1);
    padding: 0.5rem 1rem;
    border-radius: 8px;
  }

  .status-badge {
    padding: 0.375rem 0.75rem;
    border-radius: 100px;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .status-badge.available {
    background: rgba(34, 197, 94, 0.1);
    color: #22c55e;
  }

  .card-header h1 {
    font-size: 2rem;
    letter-spacing: 2px;
    margin-bottom: 0.5rem;
  }

  .card-header p {
    color: var(--text-secondary);
  }

  .privacy-notice {
    display: flex;
    gap: 1rem;
    padding: 1.25rem;
    background: rgba(255, 107, 53, 0.05);
    border: 1px solid rgba(255, 107, 53, 0.2);
    border-radius: 12px;
    margin-bottom: 2rem;
  }

  .privacy-notice svg {
    color: var(--accent-primary);
    flex-shrink: 0;
    margin-top: 2px;
  }

  .privacy-notice strong {
    display: block;
    margin-bottom: 0.25rem;
  }

  .privacy-notice p {
    color: var(--text-secondary);
    font-size: 0.875rem;
    margin: 0;
  }

  .form-section {
    margin-bottom: 2rem;
  }

  .form-section h3 {
    font-size: 0.875rem;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 1rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px solid var(--border-color);
  }

  .form-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
  }

  .full-width {
    grid-column: span 2;
  }

  .input-hint {
    font-size: 0.75rem;
    color: var(--text-muted);
    margin-top: 0.375rem;
    display: block;
  }

  .form-actions {
    margin-top: 2rem;
  }

  .form-actions .btn {
    width: 100%;
  }

  /* Success Card */
  .success-card {
    text-align: center;
    padding: 3rem;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 24px;
  }

  .success-icon {
    width: 88px;
    height: 88px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--accent-primary);
    border-radius: 50%;
    margin: 0 auto 1.5rem;
    color: var(--bg-dark);
  }

  .success-card h1 {
    font-size: 2rem;
    letter-spacing: 2px;
    margin-bottom: 0.75rem;
  }

  .success-card > p {
    color: var(--text-secondary);
    max-width: 400px;
    margin: 0 auto 2rem;
  }

  .preview-box {
    background: var(--bg-elevated);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    padding: 1.5rem;
    margin-bottom: 2rem;
    text-align: left;
  }

  .preview-box h4 {
    font-size: 0.8125rem;
    color: var(--text-muted);
    margin-bottom: 1rem;
  }

  .preview-content {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }

  .preview-item {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .preview-label {
    font-size: 0.75rem;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .preview-value {
    font-size: 1rem;
    font-weight: 500;
  }

  .preview-value.masked {
    color: var(--accent-primary);
  }

  .success-actions {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  @media (max-width: 600px) {
    .form-grid {
      grid-template-columns: 1fr;
    }

    .full-width {
      grid-column: span 1;
    }

    .activate-card {
      padding: 1.5rem;
    }

    .preview-content {
      grid-template-columns: 1fr;
    }
  }
`
