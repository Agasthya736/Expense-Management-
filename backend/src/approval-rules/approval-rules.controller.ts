import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApprovalRulesService } from './approval-rules.service';
import { CreateApprovalRuleDto } from './dto/create-approval-rule.dto';
import { UpdateApprovalRuleDto } from './dto/update-approval-rule.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('approval-rules')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
export class ApprovalRulesController {
  constructor(private readonly approvalRulesService: ApprovalRulesService) {}

  @Post()
  create(@Request() req, @Body() createApprovalRuleDto: CreateApprovalRuleDto) {
    return this.approvalRulesService.create(req.user.companyId, createApprovalRuleDto);
  }

  @Get()
  findAll(@Request() req) {
    return this.approvalRulesService.findAll(req.user.companyId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.approvalRulesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateApprovalRuleDto: UpdateApprovalRuleDto) {
    return this.approvalRulesService.update(id, updateApprovalRuleDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.approvalRulesService.remove(id);
  }
}
