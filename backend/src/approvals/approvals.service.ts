import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ApproveExpenseDto } from './dto/approve-expense.dto';

@Injectable()
export class ApprovalsService {
  constructor(private prisma: PrismaService) {}

  async findPendingApprovals(approverId: string, companyId: string) {
    return this.prisma.approval.findMany({
      where: {
        approverId,
        status: 'PENDING',
        expense: {
          companyId,
        },
      },
      include: {
        expense: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
              },
            },
            files: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findAllApprovals(companyId: string, approverId?: string) {
    const where: any = {
      expense: {
        companyId,
      },
    };

    if (approverId) {
      where.approverId = approverId;
    }

    return this.prisma.approval.findMany({
      where,
      include: {
        expense: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
              },
            },
            files: true,
          },
        },
        approver: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async approveExpense(
    approvalId: string,
    approverId: string,
    approveExpenseDto: ApproveExpenseDto,
  ) {
    const approval = await this.prisma.approval.findUnique({
      where: { id: approvalId },
      include: {
        expense: true,
      },
    });

    if (!approval) {
      throw new NotFoundException('Approval not found');
    }

    if (approval.approverId !== approverId) {
      throw new ForbiddenException('You are not assigned to approve this expense');
    }

    if (approval.status !== 'PENDING') {
      throw new ForbiddenException('This approval has already been processed');
    }

    // Update approval status
    const updatedApproval = await this.prisma.approval.update({
      where: { id: approvalId },
      data: {
        status: 'APPROVED',
        comments: approveExpenseDto.comments,
        approvedAt: new Date(),
      },
    });

    // Update expense status
    await this.prisma.expense.update({
      where: { id: approval.expenseId },
      data: {
        status: 'APPROVED',
      },
    });

    return updatedApproval;
  }

  async rejectExpense(
    approvalId: string,
    approverId: string,
    approveExpenseDto: ApproveExpenseDto,
  ) {
    const approval = await this.prisma.approval.findUnique({
      where: { id: approvalId },
      include: {
        expense: true,
      },
    });

    if (!approval) {
      throw new NotFoundException('Approval not found');
    }

    if (approval.approverId !== approverId) {
      throw new ForbiddenException('You are not assigned to approve this expense');
    }

    if (approval.status !== 'PENDING') {
      throw new ForbiddenException('This approval has already been processed');
    }

    // Update approval status
    const updatedApproval = await this.prisma.approval.update({
      where: { id: approvalId },
      data: {
        status: 'REJECTED',
        comments: approveExpenseDto.comments,
        approvedAt: new Date(),
      },
    });

    // Update expense status
    await this.prisma.expense.update({
      where: { id: approval.expenseId },
      data: {
        status: 'REJECTED',
      },
    });

    return updatedApproval;
  }

  async getApprovalStats(approverId: string) {
    const [total, pending, approved, rejected] = await Promise.all([
      this.prisma.approval.count({ where: { approverId } }),
      this.prisma.approval.count({ where: { approverId, status: 'PENDING' } }),
      this.prisma.approval.count({ where: { approverId, status: 'APPROVED' } }),
      this.prisma.approval.count({ where: { approverId, status: 'REJECTED' } }),
    ]);

    return {
      total,
      pending,
      approved,
      rejected,
    };
  }
}
