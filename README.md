# 🚗 Vexa — Car Insurance Expiry Tracker

> **Never miss your car insurance renewal.**  
> Scan or upload your insurance documents, extract expiry dates automatically, and get reminders before policies expire.

---

## ✨ Features

- 🔐 **Authentication** — Sign up / sign in with email
- 🏠 **Home Dashboard** — Insurance status cards with countdown timers
- 🚘 **My Vehicles** — Manage multiple vehicles and their insurance
- 📷 **Scan / Upload** — Camera scanner with OCR simulation + document upload
- 📄 **Documents Repo** — View and manage all uploaded insurance certificates
- 🔔 **Smart Reminders** — Configurable alerts at 30, 14, 7, 3 days before expiry
- 👤 **Profile & Settings** — Manage your account and notification preferences
- 🌙 **Dark / Light Theme** — Fully supported

---

## 🛠️ Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Frontend    | React 18 + TypeScript + Vite        |
| Styling     | Tailwind CSS + Radix UI             |
| State       | React Context + localStorage        |
| Backend     | Supabase (Auth, Database, Storage)  |
| Icons       | Lucide React                        |
| Toasts      | Sonner                              |

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/fifilx/vexa.git
cd vexa/vexa-reminder-main
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Supabase

Copy `.env.example` to `.env` and fill in your Supabase project credentials:

```bash
cp .env.example .env
```

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

> Get these from your [Supabase Dashboard → Settings → API](https://supabase.com/dashboard/project/_/settings/api)

### 4. Set up the database

Run the migration in your Supabase SQL Editor:

```
supabase/migrations/001_vexa_schema.sql
```

This creates:
- `profiles` table (linked to Supabase auth)
- `vehicles` table
- `insurance_policies` table
- `insurance_documents` table
- `insurance-documents` storage bucket
- Row Level Security policies
- Performance indexes

### 5. Start the dev server

```bash
npm run dev
```

Open [http://localhost:8080](http://localhost:8080)

---

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/           # AuthModal (Splash, Welcome, Sign In, Register)
│   ├── dashboard/      # HomeDashboard
│   ├── documents/      # DocumentsRepo
│   ├── layout/         # AppLayout (sidebar + bottom nav)
│   ├── policy/         # PolicyDetailModal (details + history)
│   ├── profile/        # ProfileSettings
│   ├── scanner/        # InsuranceScannerModal (OCR + Upload)
│   └── vehicles/       # MyVehicles
├── context/
│   └── VexaContext.tsx # Global state management
├── lib/
│   └── supabase.ts     # Supabase client + helper functions
├── types/
│   └── vexa.ts         # TypeScript interfaces
└── main.tsx
supabase/
└── migrations/
    └── 001_vexa_schema.sql
```

---

## 🌍 Environment Variables

| Variable               | Description                        |
|------------------------|------------------------------------|
| `VITE_SUPABASE_URL`    | Your Supabase project URL          |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anonymous API key  |

The app works **without Supabase** (using localStorage as a fallback) so you can explore it immediately even without an account.

---

## 📜 License

MIT © Vexa
