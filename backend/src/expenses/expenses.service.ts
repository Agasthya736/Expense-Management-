import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';

@Injectable()
export class ExpensesService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, companyId: string, createExpenseDto: CreateExpenseDto) {
    const expense = await this.prisma.expense.create({
      data: {
        ...createExpenseDto,
        amount: createExpenseDto.amount,
        userId,
        companyId,
        status: 'DRAFT',
      },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
    });

    return expense;
  }

  async submit(expenseId: string, userId: string) {
    const expense = await this.prisma.expense.findUnique({
      where: { id: expenseId },
    });

    if (!expense) {
      throw new NotFoundException('Expense not found');
    }

    if (expense.userId !== userId) {
      throw new ForbiddenException('You can only submit your own expenses');
    }

    if (expense.status !== 'DRAFT') {
      throw new ForbiddenException('Only draft expenses can be submitted');
    }

    // Find applicable approval rule
    const approvalRule = await this.prisma.approvalRule.findFirst({
      where: {
        companyId: expense.companyId,
        minAmount: { lte: expense.amount },
        OR: [
          { maxAmount: { gte: expense.amount } },
          { maxAmount: null },
        ],
      },
      orderBy: {
        minAmount: 'desc',
      },
    });

    if (!approvalRule) {
      throw new NotFoundException('No approval rule found for this expense amount');
    }

    // Find appropriate approver
    let approverId: string;
    if (approvalRule.approverId) {
      approverId = approvalRule.approverId;
    } else {
      // Find a manager in the company
      const manager = await this.prisma.user.findFirst({
        where: {
          companyId: expense.companyId,
          role: approvalRule.approverRole,
        },
      });

      if (!manager) {
        throw new NotFoundException(`No ${approvalRule.approverRole} found for approval`);
      }

      approverId = manager.id;
    }

    // Update expense and create approval
    const updatedExpense = await this.prisma.expense.update({
      where: { id: expenseId },
      data: {
        status: 'PENDING',
        submittedAt: new Date(),
        approvals: {
          create: {
            approverId,
            status: 'PENDING',
          },
        },
      },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        approvals: {
          include: {
            approver: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
              },
            },
          },
        },
      },
    });

    return updatedExpense;
  }

  async findAll(companyId: string, userId?: string, role?: string) {
    const where: any = { companyId };

    // Employees can only see their own expenses
    if (role === 'EMPLOYEE') {
      where.userId = userId;
    }
    // Managers and admins see all expenses in their company

    return this.prisma.expense.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        approvals: {
          include: {
            approver: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
              },
            },
          },
        },
        files: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string, userId: string, role: string) {
    const expense = await this.prisma.expense.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        approvals: {
          include: {
            approver: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
              },
            },
          },
        },
        files: true,
      },
    });

    if (!expense) {
      throw new NotFoundException('Expense not found');
    }

    // Employees can only view their own expenses
    if (role === 'EMPLOYEE' && expense.userId !== userId) {
      throw new ForbiddenException('You can only view your own expenses');
    }

    return expense;
  }

  async update(id: string, userId: string, updateExpenseDto: UpdateExpenseDto) {
    const expense = await this.prisma.expense.findUnique({
      where: { id },
    });

    if (!expense) {
      throw new NotFoundException('Expense not found');
    }

    if (expense.userId !== userId) {
      throw new ForbiddenException('You can only update your own expenses');
    }

    if (expense.status !== 'DRAFT') {
      throw new ForbiddenException('Only draft expenses can be updated');
    }

    return this.prisma.expense.update({
      where: { id },
      data: updateExpenseDto,
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
    });
  }

  async remove(id: string, userId: string, role: string) {
    const expense = await this.prisma.expense.findUnique({
      where: { id },
    });

    if (!expense) {
      throw new NotFoundException('Expense not found');
    }

    // Only allow deletion of own expenses or if admin
    if (role !== 'ADMIN' && expense.userId !== userId) {
      throw new ForbiddenException('You can only delete your own expenses');
    }

    if (expense.status !== 'DRAFT') {
      throw new ForbiddenException('Only draft expenses can be deleted');
    }

    await this.prisma.expense.delete({ where: { id } });
    return { message: 'Expense deleted successfully' };
  }

  async getStats(companyId: string, userId?: string, role?: string) {
    const where: any = { companyId };

    if (role === 'EMPLOYEE') {
      where.userId = userId;
    }

    const [total, pending, approved, rejected] = await Promise.all([
      this.prisma.expense.count({ where }),
      this.prisma.expense.count({ where: { ...where, status: 'PENDING' } }),
      this.prisma.expense.count({ where: { ...where, status: 'APPROVED' } }),
      this.prisma.expense.count({ where: { ...where, status: 'REJECTED' } }),
    ]);

    const totalAmount = await this.prisma.expense.aggregate({
      where: { ...where, status: 'APPROVED' },
      _sum: { amount: true },
    });

    return {
      total,
      pending,
      approved,
      rejected,
      totalApprovedAmount: totalAmount._sum.amount || 0,
    };
  }
}
