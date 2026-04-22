export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'EMPLOYEE' | 'MANAGER' | 'ADMIN';
  companyId: string;
}

export interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  expenseDate: string;
  status: 'DRAFT' | 'PENDING' | 'APPROVED' | 'REJECTED' | 'PAID';
  submittedAt?: string;
  userId: string;
  companyId: string;
  createdAt: string;
  updatedAt: string;
  user?: User;
  approvals?: Approval[];
  files?: File[];
}

export interface Approval {
  id: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  comments?: string;
  expenseId: string;
  approverId: string;
  approvedAt?: string;
  createdAt: string;
  updatedAt: string;
  expense?: Expense;
  approver?: User;
}

export interface ApprovalRule {
  id: string;
  name: string;
  minAmount: number;
  maxAmount?: number;
  approverRole: 'EMPLOYEE' | 'MANAGER' | 'ADMIN';
  requiredApprovals: number;
  approverId?: string;
  companyId: string;
  approver?: User;
}

export interface Company {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExpenseStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  totalApprovedAmount: number;
}

export interface ApprovalStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
}
