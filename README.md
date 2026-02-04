# 🚗 CarTap

**One tap away from the owner.**

CarTap is a smart QR sticker solution for vehicles. Vehicle owners get a unique QR code - when someone scans it, they can contact the owner anonymously without seeing their real phone number or full vehicle details.

## 🎯 The Concept

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   YOU (Admin)          CUSTOMER              RANDOM PERSON      │
│       │                    │                       │            │
│   Generate QRs             │                       │            │
│   (/admin)                 │                       │            │
│       │                    │                       │            │
│       ▼                    │                       │            │
│   Print stickers ─────────►│ Buys sticker          │            │
│                            │       │               │            │
│                            │       ▼               │            │
│                            │ Scans & activates     │            │
│                            │ (enters details)      │            │
│                            │       │               │            │
│                            │       ▼               │            │
│                            │ Places on car ───────►│ Scans QR   │
│                            │                       │     │      │
│                            │                       │     ▼      │
│                            │                       │ Sees only: │
│                            │                       │ •• •• 1234 │
│                            │                       │ [Call]     │
│                            │                       │ [Message]  │
│                            │                       │ [SOS]      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## ✨ Features

### 🔒 Privacy Protection
- **Masked Phone Numbers** - Callers connect through relay
- **Hidden Vehicle Details** - Only last 4 digits shown
- **Anonymous Identity** - Owner shown as "Registered User"

### 📱 For Customers
- **Easy Activation** - Scan QR → Enter details → Done
- **Account Management** - Login to edit details anytime
- **QR Download** - Re-download QR from account

### 🛠️ For Admin (You)
- **Bulk Generation** - Create 10, 50, 100 QRs at once
- **SVG Export** - High quality for printing
- **Unique IDs** - Each QR has unique code (CT...)

## 🚀 Quick Start

```bash
npm install
npm run dev
```

**App runs at:** http://localhost:5173

## 📱 Routes

| Route | Access | Purpose |
|-------|--------|---------|
| `/` | Public | Landing page |
| `/login` | Public | Customer login |
| `/account` | Logged in | Manage vehicle |
| `/activate/:id` | Public | Activate new QR |
| `/contact/:id` | Public | Contact owner |
| `/admin` | You only | Generate QRs |

## 🧪 Test Flow

1. **Generate QRs:** Go to `/admin` → Generate 10 QR codes
2. **Activate one:** Click preview on any QR → Fill details
3. **Test contact:** Go to `/contact/{qrId}` → See masked info
4. **Login:** Go to `/login` → Use the phone you registered
5. **Manage:** Edit your details in `/account`

## 🎨 Brand

- **Name:** CarTap
- **Tagline:** One tap away from the owner
- **Logo:** Fingerprint icon (tap gesture)
- **Colors:** Orange (#FF6B35) on dark (#0A0A0A)

## 🛠️ Tech Stack

- React 18 + Vite
- React Router
- QRCode.react
- Lucide Icons
- LocalStorage (demo)

## 📋 Production Needs

For launch, you'll need:

1. **Backend API** - User auth, QR data storage
2. **Database** - PostgreSQL / MongoDB
3. **Call Masking** - Twilio / Exotel integration
4. **SMS OTP** - For login verification
5. **Payment** - For selling QRs online

---

Built with ❤️ for CarTap
