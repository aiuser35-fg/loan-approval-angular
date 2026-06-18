import { LoanRequestDto, LoanDecisionDto } from './loan.dto';
export declare class LoanEvaluationEngine {
    private readonly logger;
    evaluate(request: LoanRequestDto): LoanDecisionDto;
}
