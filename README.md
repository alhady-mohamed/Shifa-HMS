<div align="center">

# Shifa HMS — Hospital Management System

**A modern, role-based Hospital & Clinic Management System built with React, TypeScript, and Tailwind CSS.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald?style=flat-square)](LICENSE)

Built by **Eng. Mohamed Alhady** • [mohamedalhady.com](https://mohamedalhady.com)

</div>

---

## Overview

**Shifa HMS** is a comprehensive Hospital Management System designed to streamline clinical, administrative, and financial workflows in a single unified web interface. It provides an interactive dashboard, patient registration, medical staff directory, appointment scheduling with calendar views, invoicing and expense tracking, human resources management, and fine-grained Role-Based Access Control (RBAC).

---

## Key Features

- **Executive Dashboard & Analytics**
  - Real-time KPI cards for total patients, active doctors, pending appointments, and collected revenue.
  - Weekly patient visit and revenue analytics visualized with Recharts.
- **Patient Management**
  - Patient directory with registration date, demographics, contact information, and medical conditions.
  - Guided patient registration workflow.
- **Medical Staff & Doctor Profiles**
  - Searchable directory by doctor name or specialization.
  - Weekly availability indicators and rich doctor profile pages (bio, experience, ratings, patient count, contact details, and daily schedules).
- **Appointment Scheduling & Calendar**
  - Dual **List** and **Calendar** views for managing clinical schedules.
  - Full lifecycle support: create, view details, edit, cancel, and delete appointments with confirmation modals.
- **Finance & Billing**
  - Financial overview dashboard with revenue vs. expense tracking.
  - Itemized patient invoices with tax calculation, status tracking (`Paid`, `Pending`, `Overdue`), and payment method support (`Cash`, `Card`, `Insurance`, `Bank Transfer`).
  - Clinic expense management across categories (`Salary`, `Inventory`, `Utilities`, `Equipment`, `Maintenance`, `Other`).
- **Human Resources Management (HRM)**
  - Employee directory and onboarding (`Full-Time`, `Part-Time`, `Contract`).
  - Leave request submission and approval/rejection workflows (`Sick`, `Vacation`, `Personal`, `Maternity`).
  - Payroll overview.
- **System Administration & RBAC**
  - User account management (`Active`, `Locked`, `Disabled`) with account lock/unlock controls.
  - Granular Role-Based Access Control (`Administrator`, `Doctor`, `Receptionist`, plus custom roles) controlling both page-level and tab/action-level permissions.
  - Comprehensive audit logs tracking user logins, record changes, permission updates, and security alerts.
- **Notifications & Clinic Settings**
  - Categorized notification center (`SYSTEM`, `CLINICAL`, `ADMIN`, `BILLING`) with read/unread management.
  - Clinic profile configuration (name, address, contact info, currency, timezone, tax rate) and user account preferences.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Frontend Framework** | React 19 + TypeScript 5.8 |
| **Build Tool** | Vite 6 |
| **Styling** | Tailwind CSS |
| **Charts & Visualization** | Recharts |
| **Icons** | Lucide React |
| **State / Data Layer** | Client-side modular service (`services/mockDatabase.ts`) |

---

## Project Structure

```text
shifa-hms/
├── components/
│   ├── AppointmentCalendar.tsx    # Interactive monthly/daily appointment calendar
│   ├── AppointmentScheduling.tsx  # Create & edit appointment form
│   ├── FinanceBilling.tsx         # Financial dashboard, invoices & expenses
│   ├── HRM.tsx                    # Employee directory, leave management & payroll
│   ├── LoginScreen.tsx            # Authentication screen
│   ├── NotificationsView.tsx      # System & clinical notification center
│   ├── PatientRegistration.tsx    # New patient registration form
│   ├── SettingsView.tsx           # Clinic & account settings
│   ├── StatsCard.tsx              # Reusable KPI summary card
│   └── SystemManagement.tsx       # Users, RBAC roles, audit logs & security
├── services/
│   └── mockDatabase.ts            # In-memory data store, RBAC defaults & audit logging
├── App.tsx                        # Main application shell, routing & layout
├── index.tsx                      # React entry point
├── index.html                     # HTML entry point & Tailwind configuration
├── index.css                      # Global utility animations
├── types.ts                       # TypeScript interfaces & domain enums
├── metadata.json                  # Application metadata
├── vite.config.ts                 # Vite configuration
├── tsconfig.json                  # TypeScript configuration
└── package.json                   # Project scripts & dependencies
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (or `bun` / `pnpm` / `yarn`)

### Installation & Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/shifa-hms.git
   cd shifa-hms
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`.

4. **Type-check and build for production**
   ```bash
   npm run lint
   npm run build
   ```

---

## Demo Accounts

The application includes a pre-seeded client-side demo store (`services/mockDatabase.ts`) so you can explore different RBAC permission levels immediately (any non-empty password works in demo mode):

| Role | Username | Access Level |
| --- | --- | --- |
| **Administrator** | `admin` | Full access to all modules, user management, RBAC, and settings |
| **Doctor** | `drabdi` | Access to Dashboard, Patients, Doctors, and Appointments |

> **Note:** Data is stored in-memory for demonstration purposes and resets on page reload. To use in production, connect `services/mockDatabase.ts` to a persistent backend API or database.

---

## Author

Designed and built by **Eng. Mohamed Alhady**.

- **Website:** [https://mohamedalhady.com](https://mohamedalhady.com)

---

## License

This project is open-source and available under the [MIT License](LICENSE).
