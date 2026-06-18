import { Injectable, Logger } from '@nestjs/common';
import { LoanRequestDto, LoanDecisionDto } from './loan.dto';

/**
 * LoanEvaluationEngine is responsible for evaluating loan requests
 * based on credit score and other applicant factors.
 */
@Injectable()
export class LoanEvaluationEngine {
  private readonly logger = new Logger(LoanEvaluationEngine.name);

  /**
   * Evaluates a loan request and determines approval status and interest rate.
   *
   * Approval criteria:
   * - Credit score >= 750: APPROVED at 7.5% interest
   * - Credit score >= 600: APPROVED at 12.0% interest
   * - Credit score < 600: REJECTED with no interest rate
   *
   * @param request The loan request to evaluate
   * @returns LoanDecisionDto with approval status and interest rate if approved
   */
  evaluate(request: LoanRequestDto): LoanDecisionDto {
    this.logger.log(`Evaluating loan for applicantId: ${request.applicantId}`);

    if (request.creditScore >= 750) {
      this.logger.log(
        `Applicant ${request.applicantId} approved with excellent profile (credit score: ${request.creditScore})`
      );
      return {
        applicantId: request.applicantId,
        status: 'APPROVED',
        interestRate: 7.5,
        reason: 'Excellent profile'
      };
    }

    if (request.creditScore >= 600) {
      this.logger.log(
        `Applicant ${request.applicantId} approved with standard profile (credit score: ${request.creditScore})`
      );
      return {
        applicantId: request.applicantId,
        status: 'APPROVED',
        interestRate: 12.0,
        reason: 'Standard profile'
      };
    }

    this.logger.warn(
      `Applicant ${request.applicantId} rejected due to low credit score (${request.creditScore})`
    );
    return {
      applicantId: request.applicantId,
      status: 'REJECTED',
      interestRate: null,
      reason: 'Credit score too low'
    };
  }
}
