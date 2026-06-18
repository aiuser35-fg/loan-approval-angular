import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { LoanDecision, LoanRequest, LoanRequestSchema } from './loan.model';
import { HealthStatus } from './models/health.model';

@Injectable({ providedIn: 'root' })
export class LoanService {
  private readonly apiUrl = 'http://localhost:3000/api/loans';
  private readonly healthUrl = 'http://localhost:3000/api/health';

  constructor(private http: HttpClient) {}

  /**
   * Evaluates a loan request and returns the decision.
   * @param request The loan request to evaluate
   * @returns Observable of LoanDecision
   */
  evaluate(request: LoanRequest): Observable<LoanDecision> {
    return this.http.post<LoanDecision>(`${this.apiUrl}/evaluate`, request).pipe(
      catchError(error => throwError(() => new Error('Failed to evaluate loan request')))
    );
  }

  /**
   * Retrieves loan request history for an applicant.
   * @param applicantId The ID of the applicant
   * @returns Observable of array of LoanRequest
   */
  getHistory(applicantId: string): Observable<LoanRequest[]> {
    return this.http.get<LoanRequest[]>(`${this.apiUrl}/history/${applicantId}`).pipe(
      catchError(error => throwError(() => new Error('Failed to retrieve loan history')))
    );
  }

  /**
   * Validates a loan request against the schema and evaluates it if valid.
   * @param rawData Unknown object to validate and evaluate
   * @returns Observable of LoanDecision
   * @throws Error if validation fails with Zod error messages
   */
  validateAndEvaluate(rawData: unknown): Observable<LoanDecision> {
    const result = LoanRequestSchema.safeParse(rawData);

    if (!result.success) {
      const errorMessages = result.error.issues
        .map((issue) => issue.message)
        .join(', ');
      return throwError(() => new Error(errorMessages));
    }

    return this.evaluate(result.data);
  }

  /**
   * Retrieves the health status of the backend service.
   * @returns Observable of HealthStatus
   */
  getHealth(): Observable<HealthStatus> {
    return this.http.get<HealthStatus>(this.healthUrl).pipe(
      catchError(error => throwError(() => new Error('Failed to retrieve health status')))
    );
  }
}