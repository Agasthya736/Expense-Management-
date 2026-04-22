import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateApprovalRuleDto } from './dto/create-approval-rule.dto';
import { UpdateApprovalRuleDto } from './dto/update-approval-rule.dto';

@Injectable()
export class ApprovalRulesService {
  constructor(private prisma: PrismaService) {}

  async create(companyId: string, createApprovalRuleDto: CreateApprovalRuleDto) {
    return this.prisma.approvalRule.create({
      data: {
        ...createApprovalRuleDto,
        companyId,
      },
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
    });
  }

  async findAll(companyId: string) {
    return this.prisma.approvalRule.findMany({
      where: { companyId },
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
      orderBy: {
        minAmount: 'asc',
      },
    });
  }

  async findOne(id: string) {
    const rule = await this.prisma.approvalRule.findUnique({
      where: { id },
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
    });

    if (!rule) {
      throw new NotFoundException('Approval rule not found');
    }

    return rule;
  }

  async update(id: string, updateApprovalRuleDto: UpdateApprovalRuleDto) {
    const rule = await this.prisma.approvalRule.findUnique({ where: { id } });
    if (!rule) {
      throw new NotFoundException('Approval rule not found');
    }

    return this.prisma.approvalRule.update({
      where: { id },
      data: updateApprovalRuleDto,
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
    });
  }

  async remove(id: string) {
    const rule = await this.prisma.approvalRule.findUnique({ where: { id } });
    if (!rule) {
      throw new NotFoundException('Approval rule not found');
    }

    await this.prisma.approvalRule.delete({ where: { id } });
    return { message: 'Approval rule deleted successfully' };
  }
}
