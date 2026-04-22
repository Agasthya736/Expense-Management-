import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApprovalsService } from './approvals.service';
import { ApproveExpenseDto } from './dto/approve-expense.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('approvals')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ApprovalsController {
  constructor(private readonly approvalsService: ApprovalsService) {}

  @Get('pending')
  @Roles('MANAGER', 'ADMIN')
  findPending(@Request() req) {
    return this.approvalsService.findPendingApprovals(
      req.user.id,
      req.user.companyId,
    );
  }

  @Get()
  @Roles('MANAGER', 'ADMIN')
  findAll(@Request() req) {
    // Managers see only their approvals, admins see all
    const approverId = req.user.role === 'MANAGER' ? req.user.id : undefined;
    return this.approvalsService.findAllApprovals(req.user.companyId, approverId);
  }

  @Get('stats')
  @Roles('MANAGER', 'ADMIN')
  getStats(@Request() req) {
    return this.approvalsService.getApprovalStats(req.user.id);
  }

  @Post(':id/approve')
  @Roles('MANAGER', 'ADMIN')
  approve(
    @Param('id') id: string,
    @Request() req,
    @Body() approveExpenseDto: ApproveExpenseDto,
  ) {
    return this.approvalsService.approveExpense(id, req.user.id, approveExpenseDto);
  }

  @Post(':id/reject')
  @Roles('MANAGER', 'ADMIN')
  reject(
    @Param('id') id: string,
    @Request() req,
    @Body() approveExpenseDto: ApproveExpenseDto,
  ) {
    return this.approvalsService.rejectExpense(id, req.user.id, approveExpenseDto);
  }
}
