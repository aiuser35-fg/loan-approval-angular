import { IsString, IsNumber, IsEnum, IsOptional } from 'class-validator';

export class LoanRequestDto {
  @IsString()
  applicantId!: string;

  @IsNumber()
  requestedAmount!: number;

  @IsNumber()
  creditScore!: number;

  @IsNumber()
  annualIncome!: number;

  @IsEnum(['SALARIED', 'SELF_EMPLOYED', 'UNEMPLOYED', 'RETIRED'])
  employmentStatus!: string;
}

export class LoanDecisionDto {
  @IsString()
  applicantId!: string;

  @IsEnum(['APPROVED', 'REJECTED'])
  status!: 'APPROVED' | 'REJECTED';

  @IsOptional()
  @IsNumber({ allowNaN: false, allowInfinity: false })
  interestRate!: number | null;

  @IsString()
  reason!: string;
}