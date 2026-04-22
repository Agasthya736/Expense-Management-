# Expense Management System

A modern, role-based expense management platform built with Next.js, NestJS, Prisma, and PostgreSQL.

## 🎯 Project Overview

This system streamlines expense submission, approval workflows, and policy management across three distinct roles:

- **Employees**: Submit expenses with receipts, track status in real-time
- **Managers**: Review pending expenses, approve/reject with comments
- **Admins**: Configure approval rules, manage users and company settings

## 🏗️ Architecture

### Tech Stack

**Frontend**
- Next.js 14 (App Router)
- React 18 with TypeScript
- Tailwind CSS for styling
- JWT authentication
- Role-based routing

**Backend**
- NestJS framework
- Prisma ORM
- PostgreSQL database
- JWT authentication
- DTO validation with class-validator

### Database Schema

```prisma
- Company (organizations)
- User (employees, managers, admins)
- Expense (expense records)
- ApprovalRule (amount-based routing)
- Approval (approval tracking)
- File (receipt attachments)
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

1. **Clone and install dependencies**

```bash
# Install backend
cd backend
npm install

# Install frontend
cd ../frontend
npm install
```

2. **Database setup**

```bash
# Create PostgreSQL database
createdb expense_management

# Configure environment
cd backend
cp .env.example .env
# Edit .env with your database credentials

# Run migrations
npx prisma migrate dev
npx prisma generate

# Seed initial data
npm run seed
```

3. **Start development servers**

```bash
# Terminal 1 - Backend (port 3001)
cd backend
npm run start:dev

# Terminal 2 - Frontend (port 3000)
cd frontend
npm run dev
```

4. **Access the application**

Open http://localhost:3000

**Default login credentials:**
- Admin: admin@company.com / admin123
- Manager: manager@company.com / manager123
- Employee: employee@company.com / employee123

## 📁 Project Structure

```
expense-management/
├── backend/
│   ├── src/
│   │   ├── auth/           # Authentication module
│   │   ├── users/          # User management
│   │   ├── expenses/       # Expense operations
│   │   ├── approvals/      # Approval workflow
│   │   ├── companies/      # Company management
│   │   ├── files/          # File handling
│   │   └── prisma/         # Database schema
│   └── prisma/
│       └── schema.prisma
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── (auth)/     # Auth pages
│   │   │   ├── dashboard/  # Role-based dashboards
│   │   │   ├── employee/   # Employee pages
│   │   │   ├── manager/    # Manager pages
│   │   │   └── admin/      # Admin pages
│   │   ├── components/     # Reusable components
│   │   ├── lib/            # Utilities
│   │   └── types/          # TypeScript types
│   └── public/
│
└── README.md
```

## 🔑 Key Features

### Employee Features
- **Submit Expenses**: Form with amount, category, description, date
- **Review Before Submit**: Confirmation screen to verify details
- **Upload Receipts**: Attach supporting documents
- **Track Status**: Real-time status updates (pending/approved/rejected)
- **View History**: Complete expense history with filters

### Manager Features
- **Approval Dashboard**: Unified view of pending expenses
- **Quick Actions**: One-click approve/reject
- **Add Comments**: Provide feedback on decisions
- **Team Overview**: See all team member expenses
- **Filtering**: By status, date range, employee

### Admin Features
- **Approval Rules**: Define amount-based routing
  - Example: < $500 → Manager, ≥ $500 → Senior Manager
- **User Management**: Add/edit users, assign roles
- **Company Settings**: Configure policies and limits
- **Analytics**: Spending insights and trends

## 🔐 Authentication & Authorization

- JWT-based authentication
- Role-based access control (RBAC)
- Protected API endpoints
- Frontend route guards
- Automatic token refresh

## 🎨 Design Philosophy

The interface features a distinctive aesthetic inspired by financial software but with a modern, approachable twist:

- **Typography**: Bold display fonts paired with readable body text
- **Color System**: Professional yet vibrant palette with clear status indicators
- **Layout**: Asymmetric grids with strategic negative space
- **Interactions**: Smooth transitions and micro-animations
- **Accessibility**: WCAG AA compliant

## 📊 Workflow

1. **Expense Creation**
   - Employee fills expense form
   - Uploads receipt (optional)
   - Reviews details on confirmation screen
   - Submits expense

2. **Routing & Approval**
   - System applies approval rules
   - Routes to appropriate manager
   - Creates approval record
   - Sends notification

3. **Manager Review**
   - Manager views in dashboard
   - Reviews details and receipt
   - Approves or rejects with comment
   - Status updates in real-time

4. **Completion**
   - Employee receives notification
   - Expense marked as approved/rejected
   - Recorded in audit trail

## 🧪 Testing

```bash
# Backend tests
cd backend
npm run test
npm run test:e2e

# Frontend tests
cd frontend
npm run test
```

## 📦 Deployment

### Backend

```bash
cd backend
npm run build
npm run start:prod
```

### Frontend

```bash
cd frontend
npm run build
npm run start
```

### Environment Variables

**Backend (.env)**
```
DATABASE_URL="postgresql://user:password@localhost:5432/expense_management"
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"
PORT=3001
```

**Frontend (.env.local)**
```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## 🔧 Configuration

### Approval Rules Example

```typescript
{
  minAmount: 0,
  maxAmount: 500,
  approverRole: "MANAGER",
  requiredApprovals: 1
}
```

### Role Permissions

| Feature | Employee | Manager | Admin |
|---------|----------|---------|-------|
| Submit Expense | ✅ | ✅ | ✅ |
| Approve Expense | ❌ | ✅ | ✅ |
| Manage Users | ❌ | ❌ | ✅ |
| Edit Rules | ❌ | ❌ | ✅ |

## 🤝 Contributing

Contributions welcome! Please follow these steps:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

Built as a demonstration of modern full-stack development practices with enterprise-grade architecture.

## 📧 Support

For issues and questions, please open a GitHub issue.

---

**Made with ❤️ for better expense management**
