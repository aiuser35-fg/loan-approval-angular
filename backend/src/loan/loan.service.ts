import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { LoanDecisionDto, LoanRequestDto } from './loan.dto';
import { LoanEvaluationEngine } from './loan-evaluation.engine';

@Injectable()
export class LoanService {
  private readonly logger = new Logger(LoanService.name);

  constructor(private readonly evaluationEngine: LoanEvaluationEngine) {}

  /**
   * Evaluates a loan request by validating required fields and delegating
   * to the LoanEvaluationEngine for decision logic.
   * @param request The loan request to evaluate
   * @returns LoanDecisionDto with approval status and interest rate if approved
   * @throws BadRequestException if credit score is missing
   */
  evaluate(request: LoanRequestDto): LoanDecisionDto {
    this.logger.log(`Processing loan evaluation for applicantId: ${request.applicantId}`);

    if (!request.creditScore) {
      throw new BadRequestException('Credit score is required');
    }

    return this.evaluationEngine.evaluate(request);
  }
}