import { IsOptional, IsString } from 'class-validator';

export class ApproveExpenseDto {
  @IsString()
  @IsOptional()
  comments?: string;
}
