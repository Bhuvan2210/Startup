import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import { Car, User, Phone, Hash, Palette, Edit2, Save, X, LogOut, Eye, Shield, Download, Fingerprint } from 'lucide-react'

export default function Account() {
  const navigate = useNavigate()
  const [vehicles, setVehicles] = useState([])
  const [selectedVehicle, setSelectedVehicle] = useState(null)
  const [editing, setEditing] = useState(false)
  const [editData, setEditData] = useState({})
  const [loggedInPhone, setLoggedInPhone] = useState(null)

  useEffect(() => {
    const phone = localStorage.getItem('loggedInPhone')
    if (!phone) {
      navigate('/login')
      return
    }
    setLoggedInPhone(phone)

    // Load all vehicles for this phone
    const userVehicles = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key.startsWith('qr_')) {
        const data = JSON.parse(localStorage.getItem(key))
        if (data.activated && data.owner?.phone?.replace(/\s/g, '') === phone.replace(/\s/g, '')) {
          userVehicles.push(data)
        }
      }
    }
    setVehicles(userVehicles)
    if (userVehicles.length > 0) {
      setSelectedVehicle(userVehicles[0])
    }
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('loggedInPhone')
    navigate('/')
  }

  const startEditing = () => {
    setEditData({
      name: selectedVehicle.owner.name,
      phone: selectedVehicle.owner.phone,
      vehicleColor: selectedVehicle.vehicle.color,
    })
    setEditing(true)
  }

  const cancelEditing = () => {
    setEditing(false)
    setEditData({})
  }

  const saveChanges = () => {
    // Update the vehicle data
    const updatedData = {
      ...selectedVehicle,
      owner: {
        ...selectedVehicle.owner,
        name: editData.name,
        phone: editData.phone,
      },
      vehicle: {
        ...selectedVehicle.vehicle,
        color: editData.vehicleColor,
      }
    }

    localStorage.setItem(`qr_${selectedVehicle.qrId}`, JSON.stringify(updatedData))
    
    // Update local state
    setSelectedVehicle(updatedData)
    setVehicles(prev => prev.map(v => v.qrId === selectedVehicle.qrId ? updatedData : v))
    setEditing(false)

    // Update logged in phone if changed
    if (editData.phone !== loggedInPhone) {
      localStorage.setItem('loggedInPhone', editData.phone)
      setLoggedInPhone(editData.phone)
    }
  }

  const downloadQR = () => {
    const svg = document.getElementById(`qr-${selectedVehicle.qrId}`)
    if (!svg) return
    
    const svgData = new XMLSerializer().serializeToString(svg)
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(svgBlob)
    
    const link = document.createElement('a')
    link.href = url
    link.download = `cartap-${selectedVehicle.qrId}.svg`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  if (!loggedInPhone) {
    return null
  }

  return (
    <div className="account-page">
      {/* Navigation */}
      <nav className="nav">
        <div className="container nav-content">
          <Link to="/" className="logo">
            <div className="logo-icon">
              <Fingerprint size={26} />
            </div>
            <span className="bebas logo-text">CARTAP</span>
          </Link>
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </nav>

      <div className="account-container">
        <div className="container">
          <div className="account-header">
            <h1 className="bebas">MY ACCOUNT</h1>
            <p>Manage your vehicle details and QR code</p>
          </div>

          {vehicles.length === 0 ? (
            <div className="empty-state">
              <Car size={48} />
              <h3>No Vehicles Found</h3>
              <p>You haven't activated any QR codes yet.</p>
            </div>
          ) : (
            <div className="account-grid">
              {/* Vehicle Selector (if multiple) */}
              {vehicles.length > 1 && (
                <div className="vehicle-selector">
                  <h3>Your Vehicles</h3>
                  <div className="vehicle-list">
                    {vehicles.map(v => (
                      <button
                        key={v.qrId}
                        className={`vehicle-option ${selectedVehicle?.qrId === v.qrId ? 'active' : ''}`}
                        onClick={() => { setSelectedVehicle(v); setEditing(false); }}
                      >
                        <Car size={18} />
                        <span>{v.vehicle.maskedNumber}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Main Content */}
              {selectedVehicle && (
                <div className="account-content">
                  {/* QR Code Card */}
                  <div className="qr-card">
                    <div className="qr-wrapper">
                      <QRCodeSVG
                        id={`qr-${selectedVehicle.qrId}`}
                        value={`${window.location.origin}/contact/${selectedVehicle.qrId}`}
                        size={160}
                        level="H"
                        includeMargin={true}
                        bgColor="#ffffff"
                        fgColor="#0a0a0a"
                      />
                    </div>
                    <div className="qr-info">
                      <span className="qr-id bebas">{selectedVehicle.qrId}</span>
                      <span className="qr-status active">Active</span>
                    </div>
                    <div className="qr-actions">
                      <button className="btn btn-secondary btn-small" onClick={downloadQR}>
                        <Download size={16} />
                        Download
                      </button>
                      <Link 
                        to={`/contact/${selectedVehicle.qrId}`} 
                        className="btn btn-secondary btn-small"
                        target="_blank"
                      >
                        <Eye size={16} />
                        Preview
                      </Link>
                    </div>
                  </div>

                  {/* Details Card */}
                  <div className="details-card">
                    <div className="details-header">
                      <h2>Vehicle Details</h2>
                      {!editing ? (
                        <button className="edit-btn" onClick={startEditing}>
                          <Edit2 size={16} />
                          Edit
                        </button>
                      ) : (
                        <div className="edit-actions">
                          <button className="save-btn" onClick={saveChanges}>
                            <Save size={16} />
                            Save
                          </button>
                          <button className="cancel-btn" onClick={cancelEditing}>
                            <X size={16} />
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="details-grid">
                      {/* Vehicle Number - Not editable */}
                      <div className="detail-item">
                        <div className="detail-label">
                          <Hash size={14} />
                          Vehicle Number
                        </div>
                        <div className="detail-value locked">
                          {selectedVehicle.vehicle.number}
                          <span className="lock-note">Cannot be changed</span>
                        </div>
                      </div>

                      {/* Vehicle Type - Not editable */}
                      <div className="detail-item">
                        <div className="detail-label">
                          <Car size={14} />
                          Vehicle Type
                        </div>
                        <div className="detail-value locked">
                          <span style={{ textTransform: 'capitalize' }}>{selectedVehicle.vehicle.type}</span>
                          <span className="lock-note">Cannot be changed</span>
                        </div>
                      </div>

                      {/* Color - Editable */}
                      <div className="detail-item">
                        <div className="detail-label">
                          <Palette size={14} />
                          Vehicle Color
                        </div>
                        {editing ? (
                          <input
                            type="text"
                            value={editData.vehicleColor}
                            onChange={(e) => setEditData(prev => ({ ...prev, vehicleColor: e.target.value }))}
                            className="detail-input"
                          />
                        ) : (
                          <div className="detail-value">{selectedVehicle.vehicle.color}</div>
                        )}
                      </div>

                      {/* Owner Name - Editable */}
                      <div className="detail-item">
                        <div className="detail-label">
                          <User size={14} />
                          Owner Name
                        </div>
                        {editing ? (
                          <input
                            type="text"
                            value={editData.name}
                            onChange={(e) => setEditData(prev => ({ ...prev, name: e.target.value }))}
                            className="detail-input"
                          />
                        ) : (
                          <div className="detail-value">{selectedVehicle.owner.name}</div>
                        )}
                      </div>

                      {/* Phone - Editable */}
                      <div className="detail-item full-width">
                        <div className="detail-label">
                          <Phone size={14} />
                          Phone Number
                        </div>
                        {editing ? (
                          <input
                            type="tel"
                            value={editData.phone}
                            onChange={(e) => setEditData(prev => ({ ...prev, phone: e.target.value }))}
                            className="detail-input"
                          />
                        ) : (
                          <div className="detail-value">{selectedVehicle.owner.phone}</div>
                        )}
                      </div>
                    </div>

                    {/* Privacy Notice */}
                    <div className="privacy-notice">
                      <Shield size={18} />
                      <div>
                        <strong>Your privacy is protected</strong>
                        <p>When someone scans your QR, they only see "{selectedVehicle.vehicle.maskedNumber}" and can contact you anonymously.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .account-page {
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

        .logout-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.625rem 1.25rem;
          background: var(--bg-elevated);
          border: 1px solid var(--border-color);
          border-radius: 10px;
          color: var(--text-secondary);
          font-size: 0.875rem;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s ease;
        }

        .logout-btn:hover {
          background: var(--bg-card);
          border-color: var(--accent-emergency);
          color: var(--accent-emergency);
        }

        .account-container {
          padding: 7rem 0 3rem;
        }

        .account-header {
          margin-bottom: 2rem;
        }

        .account-header h1 {
          font-size: 2.5rem;
          letter-spacing: 2px;
          margin-bottom: 0.25rem;
        }

        .account-header p {
          color: var(--text-secondary);
        }

        .empty-state {
          text-align: center;
          padding: 4rem 2rem;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 24px;
          color: var(--text-muted);
        }

        .empty-state svg {
          margin-bottom: 1rem;
          opacity: 0.5;
        }

        .empty-state h3 {
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .account-grid {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        /* Vehicle Selector */
        .vehicle-selector {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 1.5rem;
        }

        .vehicle-selector h3 {
          font-size: 0.875rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 1rem;
        }

        .vehicle-list {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .vehicle-option {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.25rem;
          background: var(--bg-elevated);
          border: 1px solid var(--border-color);
          border-radius: 10px;
          color: var(--text-secondary);
          font-family: inherit;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .vehicle-option:hover {
          border-color: var(--accent-primary);
        }

        .vehicle-option.active {
          background: rgba(255, 107, 53, 0.1);
          border-color: var(--accent-primary);
          color: var(--accent-primary);
        }

        /* Account Content */
        .account-content {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 1.5rem;
        }

        /* QR Card */
        .qr-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 1.5rem;
          text-align: center;
        }

        .qr-wrapper {
          background: white;
          border-radius: 16px;
          padding: 1rem;
          margin-bottom: 1rem;
        }

        .qr-info {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          margin-bottom: 1rem;
        }

        .qr-id {
          font-size: 1.125rem;
          letter-spacing: 2px;
          color: var(--accent-primary);
        }

        .qr-status {
          font-size: 0.75rem;
          padding: 0.25rem 0.75rem;
          border-radius: 100px;
          display: inline-block;
        }

        .qr-status.active {
          background: rgba(34, 197, 94, 0.1);
          color: #22c55e;
        }

        .qr-actions {
          display: flex;
          gap: 0.5rem;
        }

        .qr-actions .btn {
          flex: 1;
        }

        .btn-small {
          padding: 0.625rem 1rem;
          font-size: 0.8125rem;
        }

        /* Details Card */
        .details-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 2rem;
        }

        .details-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-color);
        }

        .details-header h2 {
          font-size: 1.25rem;
        }

        .edit-btn,
        .save-btn,
        .cancel-btn {
          display: flex;
          align-items: center;
          gap: 0.375rem;
          padding: 0.5rem 1rem;
          background: var(--bg-elevated);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          color: var(--text-secondary);
          font-size: 0.875rem;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s ease;
        }

        .edit-btn:hover {
          border-color: var(--accent-primary);
          color: var(--accent-primary);
        }

        .save-btn {
          background: var(--accent-primary);
          border-color: var(--accent-primary);
          color: var(--bg-dark);
        }

        .cancel-btn:hover {
          border-color: var(--accent-emergency);
          color: var(--accent-emergency);
        }

        .edit-actions {
          display: flex;
          gap: 0.5rem;
        }

        .details-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        .detail-item.full-width {
          grid-column: span 2;
        }

        .detail-label {
          display: flex;
          align-items: center;
          gap: 0.375rem;
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 0.5rem;
        }

        .detail-value {
          font-size: 1rem;
          padding: 0.75rem 1rem;
          background: var(--bg-elevated);
          border-radius: 10px;
        }

        .detail-value.locked {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .lock-note {
          font-size: 0.6875rem;
          color: var(--text-muted);
          background: var(--bg-dark);
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
        }

        .detail-input {
          width: 100%;
          padding: 0.75rem 1rem;
          font-size: 1rem;
          background: var(--bg-elevated);
          border: 1px solid var(--accent-primary);
          border-radius: 10px;
          color: var(--text-primary);
          font-family: inherit;
        }

        .detail-input:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.1);
        }

        .privacy-notice {
          display: flex;
          gap: 1rem;
          padding: 1.25rem;
          background: rgba(255, 107, 53, 0.05);
          border: 1px solid rgba(255, 107, 53, 0.2);
          border-radius: 12px;
          margin-top: 2rem;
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

        @media (max-width: 768px) {
          .account-content {
            grid-template-columns: 1fr;
          }

          .details-grid {
            grid-template-columns: 1fr;
          }

          .detail-item.full-width {
            grid-column: span 1;
          }
        }
      `}</style>
    </div>
  )
}
