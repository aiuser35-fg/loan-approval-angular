import { Test, TestingModule } from '@nestjs/testing';
import { LoanEvaluationEngine } from './loan-evaluation.engine';
import { LoanRequestDto, LoanDecisionDto } from './loan.dto';

describe('LoanEvaluationEngine', () => {
  let engine: LoanEvaluationEngine;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LoanEvaluationEngine]
    }).compile();

    engine = module.get<LoanEvaluationEngine>(LoanEvaluationEngine);
  });

  describe('evaluate', () => {
    it('should approve with excellent rate when credit score >= 750', () => {
      const request: LoanRequestDto = {
        applicantId: 'APP001',
        requestedAmount: 100000,
        creditScore: 800,
        annualIncome: 75000,
        employmentStatus: 'SALARIED'
      };

      const result: LoanDecisionDto = engine.evaluate(request);

      expect(result.applicantId).toBe('APP001');
      expect(result.status).toBe('APPROVED');
      expect(result.interestRate).toBe(7.5);
      expect(result.reason).toBe('Excellent profile');
    });

    it('should approve with standard rate when credit score >= 600 but < 750', () => {
      const request: LoanRequestDto = {
        applicantId: 'APP002',
        requestedAmount: 75000,
        creditScore: 650,
        annualIncome: 50000,
        employmentStatus: 'SELF_EMPLOYED'
      };

      const result: LoanDecisionDto = engine.evaluate(request);

      expect(result.applicantId).toBe('APP002');
      expect(result.status).toBe('APPROVED');
      expect(result.interestRate).toBe(12.0);
      expect(result.reason).toBe('Standard profile');
    });

    it('should reject when credit score < 600', () => {
      const request: LoanRequestDto = {
        applicantId: 'APP003',
        requestedAmount: 50000,
        creditScore: 550,
        annualIncome: 40000,
        employmentStatus: 'UNEMPLOYED'
      };

      const result: LoanDecisionDto = engine.evaluate(request);

      expect(result.applicantId).toBe('APP003');
      expect(result.status).toBe('REJECTED');
      expect(result.interestRate).toBeNull();
      expect(result.reason).toBe('Credit score too low');
    });

    it('should handle edge case: credit score exactly 750', () => {
      const request: LoanRequestDto = {
        applicantId: 'APP004',
        requestedAmount: 200000,
        creditScore: 750,
        annualIncome: 100000,
        employmentStatus: 'SALARIED'
      };

      const result: LoanDecisionDto = engine.evaluate(request);

      expect(result.status).toBe('APPROVED');
      expect(result.interestRate).toBe(7.5);
    });

    it('should handle edge case: credit score exactly 600', () => {
      const request: LoanRequestDto = {
        applicantId: 'APP005',
        requestedAmount: 150000,
        creditScore: 600,
        annualIncome: 60000,
        employmentStatus: 'RETIRED'
      };

      const result: LoanDecisionDto = engine.evaluate(request);

      expect(result.status).toBe('APPROVED');
      expect(result.interestRate).toBe(12.0);
    });
  });
});
