import { Module } from '@nestjs/common';
import { ApprovalRulesService } from './approval-rules.service';
import { ApprovalRulesController } from './approval-rules.controller';

@Module({
  controllers: [ApprovalRulesController],
  providers: [ApprovalRulesService],
})
export class ApprovalRulesModule {}
