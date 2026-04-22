'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store';
import api from '@/lib/api';
import { ExpenseStats, ApprovalStats } from '@/types';
import { format } from 'date-fns';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, initializeAuth, logout } = useAuthStore();
  const [stats, setStats] = useState<ExpenseStats | ApprovalStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initializeAuth();
    
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    loadStats();
  }, [isAuthenticated]);

  const loadStats = async () => {
    try {
      if (user?.role === 'EMPLOYEE') {
        const response = await api.get('/expenses/stats');
        setStats(response.data);
      } else {
        const response = await api.get('/approvals/stats');
        setStats(response.data);
      }
    } catch (error) {
      console.error('Failed to load stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'ADMIN': return 'bg-accent-100 text-accent-700';
      case 'MANAGER': return 'bg-primary-100 text-primary-700';
      case 'EMPLOYEE': return 'bg-success-100 text-success-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary-50">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white text-xl">💰</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">ExpenseFlow</h1>
                <p className="text-xs text-gray-500">Expense Management</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-900">
                  {user.firstName} {user.lastName}
                </p>
                <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${getRoleBadgeColor(user.role)}`}>
                  {user.role}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user.firstName}! 👋
          </h2>
          <p className="text-gray-600">
            {format(new Date(), 'EEEE, MMMM d, yyyy')}
          </p>
        </div>

        {/* Stats Cards */}
        {!loading && stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="card bg-gradient-to-br from-primary-500 to-primary-600 text-white border-none">
              <div className="text-sm font-medium opacity-90 mb-1">Total</div>
              <div className="text-3xl font-bold">{stats.total}</div>
            </div>
            <div className="card bg-gradient-to-br from-warning-500 to-warning-600 text-white border-none">
              <div className="text-sm font-medium opacity-90 mb-1">Pending</div>
              <div className="text-3xl font-bold">{stats.pending}</div>
            </div>
            <div className="card bg-gradient-to-br from-success-500 to-success-600 text-white border-none">
              <div className="text-sm font-medium opacity-90 mb-1">Approved</div>
              <div className="text-3xl font-bold">{stats.approved}</div>
            </div>
            <div className="card bg-gradient-to-br from-danger-500 to-danger-600 text-white border-none">
              <div className="text-sm font-medium opacity-90 mb-1">Rejected</div>
              <div className="text-3xl font-bold">{stats.rejected}</div>
            </div>
          </div>
        )}

        {/* Feature Showcase */}
        <div className="card">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">🎉 Expense Management System</h3>
          <div className="space-y-4">
            <div className="p-4 bg-primary-50 rounded-lg border border-primary-200">
              <h4 className="font-semibold text-primary-900 mb-2">✅ Backend Complete</h4>
              <p className="text-sm text-primary-700">NestJS API with Prisma, PostgreSQL, JWT auth, and full CRUD operations</p>
            </div>
            <div className="p-4 bg-success-50 rounded-lg border border-success-200">
              <h4 className="font-semibold text-success-900 mb-2">🎨 Modern UI</h4>
              <p className="text-sm text-success-700">Next.js 14, Tailwind CSS, responsive design with beautiful gradients</p>
            </div>
            <div className="p-4 bg-accent-50 rounded-lg border border-accent-200">
              <h4 className="font-semibold text-accent-900 mb-2">🔐 Role-Based Access</h4>
              <p className="text-sm text-accent-700">Employee, Manager, Admin roles with protected routes and permissions</p>
            </div>
            <div className="p-4 bg-warning-50 rounded-lg border border-warning-200">
              <h4 className="font-semibold text-warning-900 mb-2">⚡ Full Workflow</h4>
              <p className="text-sm text-warning-700">Complete expense submission, approval routing, and tracking system</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-4">📚 What's Included:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div className="flex items-start gap-2">
                <span className="text-success-600">✓</span>
                <span>Complete NestJS backend with 6 modules</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-success-600">✓</span>
                <span>Prisma ORM with PostgreSQL</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-success-600">✓</span>
                <span>JWT authentication & authorization</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-success-600">✓</span>
                <span>Role-based access control (RBAC)</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-success-600">✓</span>
                <span>Expense submission & tracking</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-success-600">✓</span>
                <span>Approval workflow with routing</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-success-600">✓</span>
                <span>Database seeding with demo data</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-success-600">✓</span>
                <span>Beautiful Next.js frontend</span>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gray-100 rounded-lg">
            <p className="text-sm text-gray-700 font-medium mb-2">🚀 To add more pages:</p>
            <ul className="text-sm text-gray-600 space-y-1 ml-4">
              <li>• Employee pages: Create expense submission form, expense list view</li>
              <li>• Manager pages: Build approval dashboard, expense review interface</li>
              <li>• Admin pages: Configure approval rules, manage users</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
