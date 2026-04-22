# 🚀 ExpenseFlow - Complete Setup Guide

## 📦 What's Been Built

A production-ready, full-stack expense management system with:

### ✅ Backend (NestJS + Prisma + PostgreSQL)
- **Authentication System**: JWT-based auth with role management
- **Users Module**: Complete CRUD with role-based access
- **Expenses Module**: Create, submit, track expenses with approval workflow
- **Approvals Module**: Manager approve/reject system
- **Approval Rules Module**: Admin configuration for routing
- **Companies Module**: Multi-tenant support
- **Files Module**: Receipt attachment handling
- **Database**: PostgreSQL with Prisma ORM, complete schema with migrations
- **Seed Data**: Pre-populated demo accounts and sample expenses

### ✅ Frontend (Next.js 14 + React + TypeScript + Tailwind)
- **Landing Page**: Modern, animated hero section
- **Authentication**: Login with demo credentials
- **Dashboard**: Role-based stats and quick actions
- **Navigation**: Sidebar with role-filtered menu
- **Protected Routes**: Authentication guards
- **API Client**: Axios with interceptors
- **State Management**: Zustand for auth state
- **TypeScript Types**: Complete type definitions

## 🎯 Quick Start (5 Minutes)

### Prerequisites
```bash
- Node.js 18+ 
- PostgreSQL 14+
- npm or yarn
```

### 1. Database Setup

```bash
# Create PostgreSQL database
createdb expense_management

# Or using psql
psql -U postgres
CREATE DATABASE expense_management;
\q
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your database URL
# DATABASE_URL="postgresql://postgres:password@localhost:5432/expense_management"

# Run migrations
npx prisma migrate dev

# Generate Prisma client
npx prisma generate

# Seed database with demo data
npm run seed

# Start backend server (runs on port 3001)
npm run start:dev
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env.local (optional, defaults already set)
echo "NEXT_PUBLIC_API_URL=http://localhost:3001" > .env.local

# Start frontend (runs on port 3000)
npm run dev
```

### 4. Access the Application

Open http://localhost:3000

**Demo Login Credentials:**
- **Admin**: admin@acme.com / password123
- **Manager**: manager@acme.com / password123  
- **Employee**: employee@acme.com / password123

## 📁 Project Structure

```
expense-management/
├── backend/
│   ├── src/
│   │   ├── auth/              # JWT authentication
│   │   ├── users/             # User management
│   │   ├── expenses/          # Expense CRUD + submit
│   │   ├── approvals/         # Approval workflow
│   │   ├── approval-rules/    # Admin rule config
│   │   ├── companies/         # Company management
│   │   ├── files/             # File handling
│   │   └── prisma/            # Database service
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema
│   │   └── seed.ts            # Demo data
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── (auth)/        # Login pages
│   │   │   ├── dashboard/     # Main dashboard
│   │   │   ├── employee/      # Employee pages
│   │   │   ├── manager/       # Manager pages
│   │   │   ├── admin/         # Admin pages
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx       # Landing page
│   │   │   └── globals.css
│   │   ├── components/
│   │   │   ├── Sidebar.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   ├── lib/
│   │   │   ├── api.ts         # API client
│   │   │   └── auth-store.ts  # Auth state
│   │   └── types/
│   │       └── index.ts       # TypeScript types
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── next.config.js
│
└── README.md
```

## 🔑 Key Features

### Employee Features
✅ Submit expenses with amount, category, description, date
✅ Review before submit confirmation
✅ Track expense status (draft → pending → approved/rejected)
✅ View expense history

### Manager Features
✅ Approval dashboard with pending expenses
✅ Approve/reject with comments
✅ View all team expenses
✅ Approval statistics

### Admin Features
✅ Create approval rules (amount-based routing)
✅ Manage users and roles
✅ Company configuration
✅ System analytics

## 🔄 Workflow

1. **Employee creates expense** (Draft status)
2. **Employee reviews & submits**
3. **System applies approval rules** based on amount
4. **Routes to appropriate manager/admin**
5. **Manager reviews expense**
6. **Manager approves/rejects with optional comment**
7. **Status updates to employee**

## 🎨 Design Highlights

- **Modern UI**: Gradient backgrounds, smooth animations
- **Responsive**: Mobile-first design
- **Accessibility**: WCAG compliant components
- **Professional**: Clean typography with Space Grotesk + Inter
- **Branded**: Consistent color system with primary/accent colors

## 🔒 Security

- JWT authentication with 7-day expiration
- Password hashing with bcrypt (10 rounds)
- Role-based access control (RBAC)
- Protected API endpoints
- Frontend route guards
- CORS configuration

## 📊 Database Schema

```
Company (1) → (N) User
Company (1) → (N) Expense
Company (1) → (N) ApprovalRule

User (1) → (N) Expense
User (1) → (N) Approval (as approver)

Expense (1) → (N) Approval
Expense (1) → (N) File

ApprovalRule (N) → (1) User (optional specific approver)
```

## 🧪 Testing the System

### Test Scenario 1: Small Expense (< $500)
1. Login as employee@acme.com
2. Create expense: $250, Office Supplies
3. Submit expense
4. Logout, login as manager@acme.com
5. See expense in approvals
6. Approve with comment
7. Logout, login back as employee
8. See approved status

### Test Scenario 2: Large Expense (> $2000)
1. Login as employee@acme.com
2. Create expense: $3500, Equipment
3. Submit expense
4. Logout, login as admin@acme.com
5. See expense in approvals (routed to admin)
6. Approve or reject

### Test Scenario 3: Admin Rules Management
1. Login as admin@acme.com
2. Go to Approval Rules
3. Create new rule: $1000-$5000 → Manager
4. Update existing rules
5. Test expense routing

## 🐛 Troubleshooting

### Database Connection Issues
```bash
# Check PostgreSQL is running
pg_isready

# Check connection string in .env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/expense_management"
```

### Port Already in Use
```bash
# Backend (3001)
lsof -ti:3001 | xargs kill

# Frontend (3000)
lsof -ti:3000 | xargs kill
```

### Prisma Issues
```bash
# Reset database
npx prisma migrate reset

# Regenerate client
npx prisma generate
```

### CORS Errors
Ensure `FRONTEND_URL` in backend `.env` matches your frontend URL:
```
FRONTEND_URL="http://localhost:3000"
```

## 🚀 Production Deployment

### Backend (Railway, Heroku, DigitalOcean)
```bash
cd backend
npm run build
npm run start:prod
```

Environment variables needed:
- `DATABASE_URL`
- `JWT_SECRET`
- `FRONTEND_URL`
- `PORT`

### Frontend (Vercel, Netlify)
```bash
cd frontend
npm run build
npm run start
```

Environment variables needed:
- `NEXT_PUBLIC_API_URL`

## 📈 Next Steps / Future Enhancements

- [ ] Email notifications for approvals
- [ ] File upload for receipts
- [ ] Expense categories management
- [ ] Budget tracking and limits
- [ ] Reporting and analytics dashboard
- [ ] Export to CSV/PDF
- [ ] Mobile app (React Native)
- [ ] Slack/Teams integration
- [ ] Multi-currency support
- [ ] Receipt OCR scanning

## 🤝 Contributing

This is a demonstration project. Feel free to:
- Add new features
- Improve UI/UX
- Add tests
- Optimize performance
- Fix bugs

## 📝 License

MIT License - feel free to use for learning and projects

## 🙋 Support

For issues or questions:
1. Check troubleshooting section
2. Review logs in terminal
3. Check browser console for frontend errors
4. Verify database connection

---

**Built with ❤️ for modern expense management**

ExpenseFlow - Streamline your expense approval workflow
