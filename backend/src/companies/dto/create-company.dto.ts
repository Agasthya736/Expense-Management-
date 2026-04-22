import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class CreateCompanyDto {
  @IsString()
  @IsNotEmpty()
  name: string;
}

export class UpdateCompanyDto {
  @IsString()
  @IsOptional()
  name?: string;
}
