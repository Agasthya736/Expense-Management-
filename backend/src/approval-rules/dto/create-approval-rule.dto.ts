import { IsNotEmpty, IsString, IsNumber, IsEnum, IsOptional, Min } from 'class-validator';
import { Type } from 'class-transformer';

enum UserRole {
  EMPLOYEE = 'EMPLOYEE',
  MANAGER = 'MANAGER',
  ADMIN = 'ADMIN',
}

export class CreateApprovalRuleDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @Min(0)
  @Type(() => Number)
  minAmount: number;

  @IsNumber()
  @Min(0)
  @Type(() => Number)
  @IsOptional()
  maxAmount?: number;

  @IsEnum(UserRole)
  @IsNotEmpty()
  approverRole: UserRole;

  @IsNumber()
  @Min(1)
  @Type(() => Number)
  @IsOptional()
  requiredApprovals?: number;

  @IsString()
  @IsOptional()
  approverId?: string;
}

export class UpdateApprovalRuleDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsNumber()
  @Min(0)
  @Type(() => Number)
  @IsOptional()
  minAmount?: number;

  @IsNumber()
  @Min(0)
  @Type(() => Number)
  @IsOptional()
  maxAmount?: number;

  @IsEnum(UserRole)
  @IsOptional()
  approverRole?: UserRole;

  @IsNumber()
  @Min(1)
  @Type(() => Number)
  @IsOptional()
  requiredApprovals?: number;

  @IsString()
  @IsOptional()
  approverId?: string;
}
