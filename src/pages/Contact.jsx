import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Car, Phone, MessageCircle, AlertTriangle, Shield, User, Palette, Loader2, Fingerprint } from 'lucide-react'

export default function Contact() {
  const { vehicleId } = useParams()
  const navigate = useNavigate()
  const [vehicleData, setVehicleData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notActivated, setNotActivated] = useState(false)
  const [showEmergencyConfirm, setShowEmergencyConfirm] = useState(false)
  const [showCallModal, setShowCallModal] = useState(false)
  const [callConnecting, setCallConnecting] = useState(false)

  useEffect(() => {
    // Simulate loading + fetch from localStorage (in production: API call)
    setTimeout(() => {
      const stored = localStorage.getItem(`qr_${vehicleId}`)
      
      if (stored) {
        const data = JSON.parse(stored)
        if (data.activated) {
          setVehicleData(data)
        } else {
          setNotActivated(true)
        }
      } else if (vehicleId === 'demo123') {
        // Demo data
        setVehicleData({
          qrId: 'demo123',
          activated: true,
          owner: {
            name: 'Vehicle Owner',
            phone: '+91 98765 43210',
          },
          vehicle: {
            number: 'MH 01 AB 1234',
            maskedNumber: '•• •• •• 1234',
            type: 'car',
            color: 'White',
          }
        })
      } else {
        // QR not found - redirect to activation
        setNotActivated(true)
      }
      setLoading(false)
    }, 800)
  }, [vehicleId])

  const handleCall = () => {
    setShowCallModal(true)
  }

  const initiateCall = () => {
    setCallConnecting(true)
    // Simulate connecting call
    setTimeout(() => {
      // In production, this would go through your masked calling service
      // For demo, we'll just show the flow then open phone
      if (vehicleData?.owner?.phone) {
        window.location.href = `tel:${vehicleData.owner.phone.replace(/\s/g, '')}`
      }
    }, 2000)
  }

  const handleMessage = () => {
    // In production, this would go through your anonymous messaging service
    // For demo, open WhatsApp with masked context
    if (vehicleData?.owner?.phone) {
      const phoneNumber = vehicleData.owner.phone.replace(/\s/g, '').replace('+', '')
      const message = `Hi, I'm trying to reach the owner of vehicle ${vehicleData.vehicle.maskedNumber}. [Via CarTap]`
      window.location.href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    }
  }

  const handleEmergency = () => {
    setShowEmergencyConfirm(true)
  }

  const confirmEmergency = () => {
    window.location.href = 'tel:112'
  }

  if (loading) {
    return (
      <div className="contact-page loading-state">
        <div className="loader">
          <Loader2 size={48} className="spin" />
          <p>Loading vehicle info...</p>
        </div>
        <style>{contactStyles}</style>
      </div>
    )
  }

  if (notActivated) {
    // Redirect to activation page
    navigate(`/activate/${vehicleId}`, { replace: true })
    return null
  }

  return (
    <div className="contact-page">
      {/* Call Modal */}
      {showCallModal && (
        <div className="modal-overlay" onClick={() => !callConnecting && setShowCallModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            {!callConnecting ? (
              <>
                <div className="modal-icon call">
                  <Phone size={32} />
                </div>
                <h2 className="bebas">ANONYMOUS CALL</h2>
                <p>Your phone number will be hidden from the vehicle owner. They will see a CarTap masked number.</p>
                <div className="call-info">
                  <div className="call-info-item">
                    <span className="label">Calling</span>
                    <span className="value">Owner of {vehicleData.vehicle.maskedNumber}</span>
                  </div>
                  <div className="call-info-item">
                    <span className="label">Your number</span>
                    <span className="value masked">Hidden</span>
                  </div>
                </div>
                <div className="modal-actions">
                  <button className="btn btn-secondary" onClick={() => setShowCallModal(false)}>
                    Cancel
                  </button>
                  <button className="btn btn-call" onClick={initiateCall}>
                    <Phone size={18} />
                    Start Call
                  </button>
                </div>
              </>
            ) : (
              <div className="connecting-state">
                <div className="connecting-animation">
                  <div className="pulse-ring"></div>
                  <div className="pulse-ring delay"></div>
                  <Phone size={32} />
                </div>
                <h3>Connecting...</h3>
                <p>Setting up secure connection</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Emergency Confirmation Modal */}
      {showEmergencyConfirm && (
        <div className="modal-overlay" onClick={() => setShowEmergencyConfirm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-icon emergency">
              <AlertTriangle size={32} />
            </div>
            <h2 className="bebas">CALL EMERGENCY SERVICES?</h2>
            <p>You're about to call 112 (Emergency Services). Only proceed if there's a genuine emergency.</p>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setShowEmergencyConfirm(false)}>
                Cancel
              </button>
              <button className="btn btn-emergency" onClick={confirmEmergency}>
                <Phone size={18} />
                Call 112
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="contact-header">
        <div className="header-bg">
          <div className="header-pattern"></div>
        </div>
        <div className="container">
          <Link to="/" className="brand-badge">
            <Fingerprint size={16} />
            <span className="bebas">CARTAP</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="contact-content">
        <div className="container">
          {/* Vehicle Card */}
          <div className="vehicle-card animate-fade-in">
            <div className="vehicle-badge">
              <Car size={20} />
              <span style={{ textTransform: 'capitalize' }}>{vehicleData.vehicle.type}</span>
            </div>
            <h1 className="bebas vehicle-number-display">{vehicleData.vehicle.maskedNumber}</h1>
            <div className="vehicle-details">
              <div className="detail">
                <Palette size={16} />
                <span>{vehicleData.vehicle.color}</span>
              </div>
            </div>
            <div className="security-note">
              <Shield size={14} />
              <span>Full number hidden for security</span>
            </div>
          </div>

          {/* Owner Info */}
          <div className="owner-card animate-fade-in animate-delay-1">
            <div className="owner-avatar">
              <User size={32} />
            </div>
            <div className="owner-info">
              <span className="owner-label">Vehicle Owner</span>
              <h2>Registered User</h2>
            </div>
            <div className="privacy-badge">
              <Shield size={14} />
              <span>Protected</span>
            </div>
          </div>

          {/* Contact Actions */}
          <div className="contact-actions animate-fade-in animate-delay-2">
            <h3>Contact Owner</h3>
            <div className="action-buttons">
              <button className="btn btn-call btn-large action-btn" onClick={handleCall}>
                <Phone size={22} />
                <span>Call</span>
                <span className="action-subtitle">Anonymous</span>
              </button>
              <button className="btn btn-message btn-large action-btn" onClick={handleMessage}>
                <MessageCircle size={22} />
                <span>Message</span>
                <span className="action-subtitle">Via WhatsApp</span>
              </button>
            </div>
            <p className="privacy-hint">
              <Shield size={14} />
              Your contact details are hidden from the owner
            </p>
          </div>

          {/* Emergency Section */}
          <div className="emergency-section animate-fade-in animate-delay-3">
            <div className="emergency-header">
              <AlertTriangle size={20} />
              <h3>Emergency?</h3>
            </div>
            <p>If there's an emergency involving this vehicle, call emergency services immediately.</p>
            <button className="btn btn-emergency btn-large emergency-btn" onClick={handleEmergency}>
              <AlertTriangle size={20} />
              Call Emergency Services (112)
            </button>
          </div>

          {/* Quick Reasons */}
          <div className="quick-reasons animate-fade-in animate-delay-4">
            <h4>Common reasons to contact:</h4>
            <div className="reason-tags">
              <span className="reason-tag">Parking blocked</span>
              <span className="reason-tag">Lights on</span>
              <span className="reason-tag">Window open</span>
              <span className="reason-tag">Minor accident</span>
              <span className="reason-tag">Towing notice</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="contact-footer">
        <div className="container">
          <p>Powered by <Link to="/" className="footer-link bebas">CARTAP</Link></p>
          <p className="footer-cta">
            <Link to="/">Get your own CarTap QR →</Link>
          </p>
        </div>
      </footer>

      <style>{contactStyles}</style>
    </div>
  )
}

const contactStyles = `
  .contact-page {
    min-height: 100vh;
    background: var(--bg-dark);
    display: flex;
    flex-direction: column;
  }

  .loading-state {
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

  /* Header */
  .contact-header {
    position: relative;
    padding: 1.5rem 0;
    border-bottom: 1px solid var(--border-color);
  }

  .header-bg {
    position: absolute;
    inset: 0;
    overflow: hidden;
  }

  .header-pattern {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255, 107, 53, 0.1) 0%, transparent 50%);
  }

  .brand-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    background: var(--bg-elevated);
    border: 1px solid var(--border-color);
    border-radius: 100px;
    color: var(--text-primary);
    text-decoration: none;
    font-size: 0.875rem;
    position: relative;
  }

  .brand-badge svg {
    color: var(--accent-primary);
  }

  /* Content */
  .contact-content {
    flex: 1;
    padding: 2rem 0;
  }

  .contact-content .container {
    max-width: 480px;
  }

  /* Vehicle Card */
  .vehicle-card {
    background: linear-gradient(135deg, var(--bg-card) 0%, var(--bg-elevated) 100%);
    border: 1px solid var(--border-color);
    border-radius: 24px;
    padding: 2rem;
    text-align: center;
    margin-bottom: 1.5rem;
    position: relative;
    overflow: hidden;
  }

  .vehicle-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: var(--gradient-hero);
  }

  .vehicle-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    background: rgba(255, 107, 53, 0.1);
    border-radius: 100px;
    font-size: 0.875rem;
    color: var(--accent-primary);
    margin-bottom: 1rem;
  }

  .vehicle-number-display {
    font-size: 2.5rem;
    letter-spacing: 4px;
    margin-bottom: 1rem;
  }

  .vehicle-details {
    display: flex;
    justify-content: center;
    gap: 1.5rem;
    margin-bottom: 1rem;
  }

  .detail {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--text-secondary);
    font-size: 0.9375rem;
  }

  .detail svg {
    color: var(--text-muted);
  }

  .security-note {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    font-size: 0.75rem;
    color: var(--text-muted);
    background: var(--bg-elevated);
    padding: 0.375rem 0.75rem;
    border-radius: 100px;
  }

  /* Owner Card */
  .owner-card {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1.5rem;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    margin-bottom: 1.5rem;
  }

  .owner-avatar {
    width: 56px;
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--bg-elevated);
    border-radius: 50%;
    color: var(--text-muted);
  }

  .owner-info {
    flex: 1;
  }

  .owner-label {
    font-size: 0.75rem;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .owner-info h2 {
    font-size: 1.25rem;
  }

  .privacy-badge {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    padding: 0.375rem 0.75rem;
    background: rgba(255, 107, 53, 0.1);
    border-radius: 100px;
    font-size: 0.75rem;
    color: var(--accent-primary);
  }

  /* Contact Actions */
  .contact-actions {
    margin-bottom: 1.5rem;
  }

  .contact-actions h3 {
    font-size: 0.875rem;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 1rem;
  }

  .action-buttons {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }

  .action-btn {
    flex-direction: column;
    gap: 0.25rem;
    padding: 1.5rem 1rem;
    border-radius: 16px;
  }

  .action-btn span {
    font-size: 1rem;
  }

  .action-subtitle {
    font-size: 0.75rem !important;
    opacity: 0.8;
    font-weight: 400;
  }

  .privacy-hint {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    margin-top: 1rem;
    font-size: 0.8125rem;
    color: var(--text-muted);
  }

  /* Emergency */
  .emergency-section {
    padding: 1.5rem;
    background: rgba(239, 68, 68, 0.05);
    border: 1px solid rgba(239, 68, 68, 0.2);
    border-radius: 16px;
    margin-bottom: 1.5rem;
  }

  .emergency-header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--accent-emergency);
    margin-bottom: 0.5rem;
  }

  .emergency-header h3 {
    font-size: 1rem;
    margin: 0;
  }

  .emergency-section > p {
    color: var(--text-secondary);
    font-size: 0.875rem;
    margin-bottom: 1rem;
  }

  .emergency-btn {
    width: 100%;
  }

  /* Quick Reasons */
  .quick-reasons {
    text-align: center;
  }

  .quick-reasons h4 {
    font-size: 0.8125rem;
    color: var(--text-muted);
    margin-bottom: 1rem;
  }

  .reason-tags {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
  }

  .reason-tag {
    padding: 0.5rem 1rem;
    background: var(--bg-elevated);
    border: 1px solid var(--border-color);
    border-radius: 100px;
    font-size: 0.8125rem;
    color: var(--text-secondary);
  }

  /* Footer */
  .contact-footer {
    padding: 1.5rem 0;
    border-top: 1px solid var(--border-color);
    text-align: center;
  }

  .contact-footer p {
    font-size: 0.875rem;
    color: var(--text-muted);
  }

  .footer-link {
    color: var(--accent-primary);
    text-decoration: none;
    letter-spacing: 2px;
  }

  .footer-cta {
    margin-top: 0.5rem;
  }

  .footer-cta a {
    color: var(--text-secondary);
    text-decoration: none;
    transition: color 0.3s ease;
  }

  .footer-cta a:hover {
    color: var(--accent-primary);
  }

  /* Modal */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.85);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    z-index: 1000;
    animation: fadeIn 0.2s ease;
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .modal {
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 24px;
    padding: 2rem;
    max-width: 400px;
    width: 100%;
    text-align: center;
    animation: slideUp 0.3s ease;
  }

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .modal-icon {
    width: 64px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    margin: 0 auto 1.5rem;
  }

  .modal-icon.emergency {
    background: rgba(239, 68, 68, 0.1);
    color: var(--accent-emergency);
  }

  .modal-icon.call {
    background: rgba(34, 197, 94, 0.1);
    color: #22c55e;
  }

  .modal h2 {
    font-size: 1.5rem;
    letter-spacing: 2px;
    margin-bottom: 0.75rem;
  }

  .modal > p {
    color: var(--text-secondary);
    margin-bottom: 1.5rem;
  }

  .call-info {
    background: var(--bg-elevated);
    border-radius: 12px;
    padding: 1rem;
    margin-bottom: 1.5rem;
    text-align: left;
  }

  .call-info-item {
    display: flex;
    justify-content: space-between;
    padding: 0.5rem 0;
  }

  .call-info-item:not(:last-child) {
    border-bottom: 1px solid var(--border-color);
  }

  .call-info-item .label {
    color: var(--text-muted);
    font-size: 0.875rem;
  }

  .call-info-item .value {
    font-weight: 500;
  }

  .call-info-item .value.masked {
    color: #22c55e;
  }

  .modal-actions {
    display: flex;
    gap: 1rem;
  }

  .modal-actions button {
    flex: 1;
  }

  /* Connecting State */
  .connecting-state {
    padding: 2rem 0;
  }

  .connecting-animation {
    position: relative;
    width: 80px;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
    color: #22c55e;
  }

  .pulse-ring {
    position: absolute;
    inset: 0;
    border: 2px solid #22c55e;
    border-radius: 50%;
    animation: pulseRing 1.5s ease-out infinite;
  }

  .pulse-ring.delay {
    animation-delay: 0.75s;
  }

  @keyframes pulseRing {
    0% {
      transform: scale(1);
      opacity: 1;
    }
    100% {
      transform: scale(1.5);
      opacity: 0;
    }
  }

  .connecting-state h3 {
    font-size: 1.25rem;
    margin-bottom: 0.25rem;
  }

  .connecting-state p {
    color: var(--text-muted);
    font-size: 0.875rem;
  }
`
