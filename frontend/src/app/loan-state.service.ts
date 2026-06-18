import { Injectable, inject } from '@angular/core';
import { signal, computed } from '@angular/core';
import { LoanService } from './loan.service';
import { LoanDecision, LoanRequest } from './loan.model';

/**
 * LoanStateService manages reactive loan evaluation state using Angular Signals.
 * It provides loading, decision, and error state, and delegates HTTP calls to LoanService.
 */
@Injectable({ providedIn: 'root' })
export class LoanStateService {
  private readonly loanService = inject(LoanService);

  // Private writable signals
  private readonly decision = signal<LoanDecision | null>(null);
  private readonly loading = signal<boolean>(false);
  private readonly error = signal<string | null>(null);

  // Public read-only computed signals
  readonly decision$ = computed(() => this.decision());
  readonly loading$ = computed(() => this.loading());
  readonly error$ = computed(() => this.error());

  // Derived computed signals for convenience
  readonly hasDecision = computed(() => this.decision() !== null);
  readonly isRejected = computed(() => this.decision()?.status === 'REJECTED');
  readonly isApproved = computed(() => this.decision()?.status === 'APPROVED');

  /**
   * Evaluates a loan request and updates the reactive state.
   * Sets loading to true, clears errors, calls the HTTP service,
   * then updates decision or error state and sets loading to false.
   *
   * @param request The loan request to evaluate
   */
  evaluate(request: LoanRequest): void {
    this.loading.set(true);
    this.error.set(null);

    this.loanService.evaluate(request).subscribe({
      next: (decision: LoanDecision) => {
        this.decision.set(decision);
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.loading.set(false);
      }
    });
  }

  /**
   * Resets all state signals to their initial values.
   * Clears decision, loading, and error state.
   */
  reset(): void {
    this.decision.set(null);
    this.error.set(null);
    this.loading.set(false);
  }
}
