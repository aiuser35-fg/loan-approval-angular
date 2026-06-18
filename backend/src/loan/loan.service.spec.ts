import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { LoanService } from './loan.service';
import { LoanEvaluationEngine } from './loan-evaluation.engine';
import { LoanRequestDto, LoanDecisionDto } from './loan.dto';

describe('LoanService', () => {
  let service: LoanService;
  let engine: LoanEvaluationEngine;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LoanService, LoanEvaluationEngine]
    }).compile();

    service = module.get<LoanService>(LoanService);
    engine = module.get<LoanEvaluationEngine>(LoanEvaluationEngine);
  });

  describe('evaluate', () => {
    it('should throw BadRequestException when credit score is missing', () => {
      const request: Partial<LoanRequestDto> = {
        applicantId: 'APP001',
        requestedAmount: 100000,
        creditScore: 0,
        annualIncome: 75000,
        employmentStatus: 'SALARIED'
      };

      expect(() => service.evaluate(request as LoanRequestDto)).toThrow(
        BadRequestException
      );
    });

    it('should delegate to LoanEvaluationEngine when credit score is valid', () => {
      const request: LoanRequestDto = {
        applicantId: 'APP001',
        requestedAmount: 100000,
        creditScore: 800,
        annualIncome: 75000,
        employmentStatus: 'SALARIED'
      };

      const expected: LoanDecisionDto = {
        applicantId: 'APP001',
        status: 'APPROVED',
        interestRate: 7.5,
        reason: 'Excellent profile'
      };

      const result = service.evaluate(request);

      expect(result).toEqual(expected);
    });

    it('should return rejected decision when credit score is too low', () => {
      const request: LoanRequestDto = {
        applicantId: 'APP003',
        requestedAmount: 50000,
        creditScore: 550,
        annualIncome: 40000,
        employmentStatus: 'UNEMPLOYED'
      };

      const result = service.evaluate(request);

      expect(result.status).toBe('REJECTED');
      expect(result.interestRate).toBeNull();
    });

    it('should return approved decision with standard rate for mid-range credit score', () => {
      const request: LoanRequestDto = {
        applicantId: 'APP002',
        requestedAmount: 75000,
        creditScore: 680,
        annualIncome: 50000,
        employmentStatus: 'SELF_EMPLOYED'
      };

      const result = service.evaluate(request);

      expect(result.status).toBe('APPROVED');
      expect(result.interestRate).toBe(12.0);
    });
  });
});
