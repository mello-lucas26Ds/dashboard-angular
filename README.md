# 💳 Payment Dashboard

[![Angular](https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white)](https://angular.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node](https://img.shields.io/badge/Node-20-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

Professional payment management dashboard built with **Angular 21** (zoneless, standalone components) consuming a Go REST API. Features enterprise-grade UI, real-time transaction tracking, and automated notifications.

---

![Dashboard Preview](./assets/dashboard-preview.jpeg)

---

## 📋 Overview

This project is the **frontend** of a full-stack payment system. It consumes the [sistema-pagamentos-go](https://github.com/mello-lucas26Ds/sistema-pagamentos-go) backend API to provide:

- Real-time transaction visualization
- Payment creation with validation
- Automated email and SMS notifications
- Search and filtering capabilities
- Responsive enterprise UI

> **Note:** This is the frontend only. The backend (Go API) is a separate repository.

---

## 🛠️ Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Angular | 21+ |
| Language | TypeScript | 5.0+ |
| Runtime | Node.js | 20+ LTS |
| Package Manager | npm | 10+ |
| Architecture | Zoneless, Standalone | Modern Angular |
| HTTP Client | HttpClient | Built-in |
| Styling | CSS3 | Custom design system |

### Key Angular Features Used

- ✅ **Standalone Components** — No NgModules
- ✅ **Zoneless Change Detection** — `provideZonelessChangeDetection()`
- ✅ **Functional DI** — `inject()` function
- ✅ **Signals-ready** — Modern reactivity
- ✅ **HttpClient** — Type-safe API calls
- ✅ **Reactive Forms** — Form validation

---

## 🏗️ Architecture
┌─────────────────────────────────────────────┐
│ ANGULAR DASHBOARD │
│ │
│ ┌─────────────┐ ┌──────────────────┐ │
│ │ Component │◄──►│ PagamentoService│ │
│ │ (Template) │ │ (HTTP Client) │ │
│ └─────────────┘ └────────┬─────────┘ │
│ │ │
└──────────────────────────────┼──────────────┘
│ HTTP/JSON
▼
┌─────────────────────────────────────────────┐
│ GO API (Backend) │
│ http://localhost:8080 │
└─────────────────────────────────────────────┘
---

## 📦 Installation

### Prerequisites

```bash
node --version    # v20.x.x or higher
npm --version     # 10.x.x or higher
ng version        # 21.x.x

If Angular CLI is not installed:
npm install -g @angular/cli

Setup
# Clone the repository
git clone https://github.com/mello-lucas26Ds/dashboard-angular.git
cd dashboard-angular

# Install dependencies
npm install

# Start the Go API (in another terminal)
cd ../sistema-pagamentos-go
go run cmd/main.go

# Start the dashboard
ng serve
Access: http://localhost:4200

🎯 Features Implemented
Feature
Description
Transaction List
Responsive data table with all payments
Real-time Search
Filter by customer name or email
Payment Creation
Form with validation
Notifications
Send email + SMS per transaction
Status Badges
Visual indicators (pending/approved)
Loading States
Spinner during API calls
Empty States
Friendly message when no data
Responsive
Mobile and desktop layouts
SVG Icons
Professional icon set (no emojis)

## Planned

Charts and analytics
CSV/PDF export
User authentication (JWT)
Dark mode
Server-side pagination
Advanced filters (date range, status)

🔌 API Integration
The dashboard consumes the Go API at http://localhost:8080.

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/pagamentos` | List all transactions |
| POST | `/pagamentos` | Create new transaction |
| GET | `/pagamentos/:id` | Get transaction by ID |
| POST | `/notificacoes/send` | Send notification |

### Data Models

**Transacao Interface** (`src/app/models/transacao.ts`)

```typescript
export interface Transacao {
  id: string;           // Unique transaction ID (UUID)
  cliente: string;      // Customer full name
  email: string;        // Valid customer email
  valor: number;        // Amount in BRL (Brazilian Real)
  status: string;       // 'pendente' | 'aprovado' | 'cancelado'
  data: string;         // ISO 8601 date string
}

Notificacao Interface
export interface Notificacao {
  email: string;           // Destination email
  mensagem_email: string;  // Email content
  sms: string;             // Phone number (E.164 format)
  mensagem_sms: string;    // SMS content
}

Service Implementation
Location: src/app/services/pagamento.service.ts
@Injectable({ providedIn: 'root' })
export class PagamentoService {
  private apiUrl = 'http://localhost:8080';
  private http = inject(HttpClient);

  getPagamentos(): Observable<Transacao[]> {
    return this.http.get<Transacao[]>(`${this.apiUrl}/pagamentos`);
  }

  createPagamento(pagamento: Partial<Transacao>): Observable<Transacao> {
    return this.http.post<Transacao>(`${this.apiUrl}/pagamentos`, pagamento);
  }

  getPagamentoById(id: string): Observable<Transacao> {
    return this.http.get<Transacao>(`${this.apiUrl}/pagamentos/${id}`);
  }

  sendNotificacao(notificacao: Notificacao): Observable<any> {
    return this.http.post(`${this.apiUrl}/notificacoes/send`, notificacao);
  }
}

📁 Project Structure
dashboard-pagamentos/
│
├── src/
│   ├── app/
│   │   ├── components/              # Reusable UI components
│   │   ├── services/                # Business logic
│   │   │   └── pagamento.service.ts # API integration
│   │   ├── models/                  # TypeScript interfaces
│   │   │   └── transacao.ts         # Data models
│   │   │
│   │   ├── app.component.ts         # Root component
│   │   ├── app.component.html       # Root template
│   │   ├── app.component.css        # Root styles
│   │   ├── app.config.ts            # App config (zoneless)
│   │   └── app.routes.ts            # Routing
│   │
│   ├── assets/                      # Static assets (images, icons)
│   ├── environments/                # Environment configs
│   │   ├── environment.ts           # Development
│   │   └── environment.prod.ts      # Production
│   │
│   ├── index.html                   # Main HTML
│   ├── main.ts                      # Bootstrap entry point
│   └── styles.css                   # Global styles
│
├── angular.json                     # Angular CLI configuration
├── package.json                     # Dependencies & scripts
├── tsconfig.json                    # TypeScript configuration
├── tsconfig.app.json                # App-specific TS config
├── .gitignore                       # Git ignore rules
└── README.md                        # This file

🗺️ Roadmap
v1.0 (Current)
✅ Functional dashboard
✅ Transaction CRUD
✅ Notification system
✅ Responsive design
✅ Professional UI

Author
#Lucas Melo Developer/Scientist

🔗 Related Projects
Backend API: sistema-pagamentos-go