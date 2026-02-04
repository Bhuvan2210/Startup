import { useState } from 'react'
import { Link } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import { Plus, Download, Copy, Check, Package, QrCode, Printer, Fingerprint } from 'lucide-react'

export default function Admin() {
  const [generatedQRs, setGeneratedQRs] = useState([])
  const [quantity, setQuantity] = useState(10)
  const [copied, setCopied] = useState(null)

  const generateQRCodes = () => {
    const newQRs = []
    for (let i = 0; i < quantity; i++) {
      const qrId = `CT${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).substring(2, 6).toUpperCase()}`
      newQRs.push({
        id: qrId,
        createdAt: new Date().toISOString(),
        url: `${window.location.origin}/activate/${qrId}`
      })
    }
    setGeneratedQRs(prev => [...newQRs, ...prev])
  }

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  const downloadQR = (qr) => {
    const svg = document.getElementById(`qr-${qr.id}`)
    if (!svg) return
    
    const svgData = new XMLSerializer().serializeToString(svg)
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(svgBlob)
    
    const link = document.createElement('a')
    link.href = url
    link.download = `cartap-${qr.id}.svg`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const downloadAllQRs = () => {
    generatedQRs.forEach((qr, index) => {
      setTimeout(() => downloadQR(qr), index * 200)
    })
  }

  return (
    <div className="admin-page">
      {/* Navigation */}
      <nav className="nav">
        <div className="container nav-content">
          <Link to="/" className="logo">
            <div className="logo-icon">
              <Fingerprint size={26} />
            </div>
            <span className="bebas logo-text">CARTAP</span>
            <span className="admin-badge">Admin</span>
          </Link>
        </div>
      </nav>

      <div className="admin-container">
        <div className="container">
          <div className="admin-header">
            <div>
              <h1 className="bebas">QR CODE GENERATOR</h1>
              <p>Generate CarTap QR codes for printing</p>
            </div>
          </div>

          {/* Generator Card */}
          <div className="generator-card">
            <div className="generator-header">
              <Package size={24} />
              <h2>Generate New Batch</h2>
            </div>
            <div className="generator-form">
              <div className="input-group">
                <label>Quantity</label>
                <div className="quantity-input">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 10))}
                    className="qty-btn"
                  >
                    -10
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    min="1"
                    max="100"
                  />
                  <button 
                    onClick={() => setQuantity(Math.min(100, quantity + 10))}
                    className="qty-btn"
                  >
                    +10
                  </button>
                </div>
              </div>
              <button className="btn btn-primary btn-large" onClick={generateQRCodes}>
                <Plus size={20} />
                Generate {quantity} QR Codes
              </button>
            </div>
          </div>

          {/* Generated QRs */}
          {generatedQRs.length > 0 && (
            <div className="generated-section">
              <div className="section-header">
                <h2>Generated QR Codes ({generatedQRs.length})</h2>
                <button className="btn btn-secondary" onClick={downloadAllQRs}>
                  <Download size={18} />
                  Download All
                </button>
              </div>

              <div className="qr-grid">
                {generatedQRs.map(qr => (
                  <div key={qr.id} className="qr-item">
                    <div className="qr-preview">
                      <QRCodeSVG
                        id={`qr-${qr.id}`}
                        value={qr.url}
                        size={140}
                        level="H"
                        includeMargin={true}
                        bgColor="#ffffff"
                        fgColor="#0a0a0a"
                      />
                    </div>
                    <div className="qr-details">
                      <span className="qr-id bebas">{qr.id}</span>
                      <span className="qr-status">Not Activated</span>
                    </div>
                    <div className="qr-actions">
                      <button 
                        className="icon-btn" 
                        onClick={() => copyToClipboard(qr.url, qr.id)}
                        title="Copy URL"
                      >
                        {copied === qr.id ? <Check size={16} /> : <Copy size={16} />}
                      </button>
                      <button 
                        className="icon-btn" 
                        onClick={() => downloadQR(qr)}
                        title="Download"
                      >
                        <Download size={16} />
                      </button>
                      <Link 
                        to={`/activate/${qr.id}`} 
                        className="icon-btn"
                        target="_blank"
                        title="Preview"
                      >
                        <QrCode size={16} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              {/* Print Template Info */}
              <div className="print-info">
                <Printer size={20} />
                <div>
                  <strong>Ready to Print</strong>
                  <p>Download the QR codes and send them to your printing vendor. Each QR code is unique and can only be activated once.</p>
                </div>
              </div>
            </div>
          )}

          {generatedQRs.length === 0 && (
            <div className="empty-state">
              <QrCode size={48} />
              <h3>No QR Codes Generated Yet</h3>
              <p>Generate your first batch of CarTap QR codes to get started</p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .admin-page {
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

        .admin-badge {
          padding: 0.25rem 0.75rem;
          background: var(--bg-elevated);
          border: 1px solid var(--border-color);
          border-radius: 100px;
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .admin-container {
          padding: 7rem 0 3rem;
        }

        .admin-header {
          margin-bottom: 2rem;
        }

        .admin-header h1 {
          font-size: 2.5rem;
          letter-spacing: 2px;
          margin-bottom: 0.25rem;
        }

        .admin-header p {
          color: var(--text-secondary);
        }

        /* Generator Card */
        .generator-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 2rem;
          margin-bottom: 2rem;
        }

        .generator-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
          color: var(--accent-primary);
        }

        .generator-header h2 {
          font-size: 1.25rem;
          color: var(--text-primary);
        }

        .generator-form {
          display: flex;
          gap: 1.5rem;
          align-items: flex-end;
        }

        .quantity-input {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .quantity-input input {
          width: 80px;
          text-align: center;
          font-size: 1.25rem;
          font-weight: 600;
        }

        .qty-btn {
          padding: 0.75rem 1rem;
          background: var(--bg-elevated);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          color: var(--text-secondary);
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s ease;
        }

        .qty-btn:hover {
          background: var(--bg-card);
          border-color: var(--accent-primary);
          color: var(--accent-primary);
        }

        /* Generated Section */
        .generated-section {
          margin-top: 2rem;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .section-header h2 {
          font-size: 1.25rem;
        }

        .qr-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 1rem;
        }

        .qr-item {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 1rem;
          text-align: center;
          transition: all 0.3s ease;
        }

        .qr-item:hover {
          border-color: var(--accent-primary);
        }

        .qr-preview {
          background: white;
          border-radius: 12px;
          padding: 0.5rem;
          margin-bottom: 1rem;
        }

        .qr-details {
          margin-bottom: 1rem;
        }

        .qr-id {
          display: block;
          font-size: 1rem;
          letter-spacing: 1px;
          color: var(--accent-primary);
          margin-bottom: 0.25rem;
        }

        .qr-status {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .qr-actions {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
        }

        .icon-btn {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-elevated);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .icon-btn:hover {
          background: var(--bg-card);
          border-color: var(--accent-primary);
          color: var(--accent-primary);
        }

        /* Print Info */
        .print-info {
          display: flex;
          gap: 1rem;
          padding: 1.5rem;
          background: rgba(255, 107, 53, 0.05);
          border: 1px solid rgba(255, 107, 53, 0.2);
          border-radius: 12px;
          margin-top: 2rem;
        }

        .print-info svg {
          color: var(--accent-primary);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .print-info strong {
          display: block;
          margin-bottom: 0.25rem;
        }

        .print-info p {
          color: var(--text-secondary);
          font-size: 0.875rem;
          margin: 0;
        }

        /* Empty State */
        .empty-state {
          text-align: center;
          padding: 4rem 2rem;
          background: var(--bg-card);
          border: 1px dashed var(--border-color);
          border-radius: 20px;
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

        @media (max-width: 600px) {
          .generator-form {
            flex-direction: column;
            align-items: stretch;
          }

          .quantity-input {
            justify-content: center;
          }
        }
      `}</style>
    </div>
  )
}
