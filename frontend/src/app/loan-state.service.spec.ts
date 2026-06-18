import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { LoanStateService } from './loan-state.service';
import { LoanService } from './loan.service';
import { LoanRequest, LoanDecision } from './loan.model';

describe('LoanStateService', () => {
  let service: LoanStateService;
  let loanService: jasmine.SpyObj<LoanService>;

  beforeEach(() => {
    const loanServiceSpy = jasmine.createSpyObj('LoanService', ['evaluate']);

    TestBed.configureTestingModule({
      providers: [
        LoanStateService,
        { provide: LoanService, useValue: loanServiceSpy }
      ]
    });

    service = TestBed.inject(LoanStateService);
    loanService = TestBed.inject(LoanService) as jasmine.SpyObj<LoanService>;
  });

  describe('initial state', () => {
    it('should have null decision', () => {
      expect(service.decision$()).toBeNull();
    });

    it('should have loading false', () => {
      expect(service.loading$()).toBe(false);
    });

    it('should have null error', () => {
      expect(service.error$()).toBeNull();
    });

    it('should have hasDecision as false', () => {
      expect(service.hasDecision()).toBe(false);
    });
  });

  describe('evaluate', () => {
    it('should set loading to true initially', () => {
      const request: LoanRequest = {
        applicantId: 'APP001',
        requestedAmount: 100000,
        creditScore: 750,
        annualIncome: 75000,
        employmentStatus: 'SALARIED'
      };

      loanService.evaluate.and.returnValue(of({} as LoanDecision));

      service.evaluate(request);
      expect(service.loading$()).toBe(true);
    });

    it('should update decision and set loading false on success', (done: DoneFn) => {
      const request: LoanRequest = {
        applicantId: 'APP001',
        requestedAmount: 100000,
        creditScore: 750,
        annualIncome: 75000,
        employmentStatus: 'SALARIED'
      };

      const mockDecision: LoanDecision = {
        applicantId: 'APP001',
        status: 'APPROVED',
        interestRate: 7.5,
        reason: 'Excellent profile'
      };

      loanService.evaluate.and.returnValue(of(mockDecision));

      service.evaluate(request);

      setTimeout(() => {
        expect(service.decision$()).toEqual(mockDecision);
        expect(service.loading$()).toBe(false);
        expect(service.error$()).toBeNull();
        done();
      }, 10);
    });

    it('should update error and set loading false on failure', (done: DoneFn) => {
      const request: LoanRequest = {
        applicantId: 'APP001',
        requestedAmount: 100000,
        creditScore: 750,
        annualIncome: 75000,
        employmentStatus: 'SALARIED'
      };

      const mockError = new Error('Network error');
      loanService.evaluate.and.returnValue(throwError(() => mockError));

      service.evaluate(request);

      setTimeout(() => {
        expect(service.decision$()).toBeNull();
        expect(service.loading$()).toBe(false);
        expect(service.error$()).toBe('Network error');
        done();
      }, 10);
    });

    it('should clear error when new evaluation starts', (done: DoneFn) => {
      const request: LoanRequest = {
        applicantId: 'APP001',
        requestedAmount: 100000,
        creditScore: 750,
        annualIncome: 75000,
        employmentStatus: 'SALARIED'
      };

      const mockDecision: LoanDecision = {
        applicantId: 'APP001',
        status: 'APPROVED',
        interestRate: 7.5,
        reason: 'Excellent profile'
      };

      // First call fails
      loanService.evaluate.and.returnValue(
        throwError(() => new Error('First error'))
      );
      service.evaluate(request);

      setTimeout(() => {
        expect(service.error$()).toBe('First error');

        // Second call succeeds
        loanService.evaluate.and.returnValue(of(mockDecision));
        service.evaluate(request);

        setTimeout(() => {
          expect(service.error$()).toBeNull();
          expect(service.decision$()).toEqual(mockDecision);
          done();
        }, 10);
      }, 10);
    });
  });

  describe('reset', () => {
    it('should reset all state to initial values', () => {
      // Set some state first
      const mockDecision: LoanDecision = {
        applicantId: 'APP001',
        status: 'APPROVED',
        interestRate: 7.5,
        reason: 'Excellent profile'
      };

      loanService.evaluate.and.returnValue(of(mockDecision));
      service.evaluate({
        applicantId: 'APP001',
        requestedAmount: 100000,
        creditScore: 750,
        annualIncome: 75000,
        employmentStatus: 'SALARIED'
      });

      // Verify state was set
      expect(service.decision$()).toBeTruthy();

      // Reset
      service.reset();

      expect(service.decision$()).toBeNull();
      expect(service.loading$()).toBe(false);
      expect(service.error$()).toBeNull();
    });
  });

  describe('computed signals', () => {
    it('should compute isApproved correctly when decision is approved', (done: DoneFn) => {
      const mockDecision: LoanDecision = {
        applicantId: 'APP001',
        status: 'APPROVED',
        interestRate: 7.5,
        reason: 'Excellent profile'
      };

      loanService.evaluate.and.returnValue(of(mockDecision));

      service.evaluate({
        applicantId: 'APP001',
        requestedAmount: 100000,
        creditScore: 750,
        annualIncome: 75000,
        employmentStatus: 'SALARIED'
      });

      setTimeout(() => {
        expect(service.isApproved()).toBe(true);
        expect(service.isRejected()).toBe(false);
        done();
      }, 10);
    });

    it('should compute isRejected correctly when decision is rejected', (done: DoneFn) => {
      const mockDecision: LoanDecision = {
        applicantId: 'APP001',
        status: 'REJECTED',
        interestRate: null,
        reason: 'Credit score too low'
      };

      loanService.evaluate.and.returnValue(of(mockDecision));

      service.evaluate({
        applicantId: 'APP001',
        requestedAmount: 100000,
        creditScore: 550,
        annualIncome: 40000,
        employmentStatus: 'UNEMPLOYED'
      });

      setTimeout(() => {
        expect(service.isRejected()).toBe(true);
        expect(service.isApproved()).toBe(false);
        done();
      }, 10);
    });

    it('should compute hasDecision based on decision value', (done: DoneFn) => {
      const mockDecision: LoanDecision = {
        applicantId: 'APP001',
        status: 'APPROVED',
        interestRate: 7.5,
        reason: 'Excellent profile'
      };

      loanService.evaluate.and.returnValue(of(mockDecision));

      expect(service.hasDecision()).toBe(false);

      service.evaluate({
        applicantId: 'APP001',
        requestedAmount: 100000,
        creditScore: 750,
        annualIncome: 75000,
        employmentStatus: 'SALARIED'
      });

      setTimeout(() => {
        expect(service.hasDecision()).toBe(true);
        done();
      }, 10);
    });
  });
});
