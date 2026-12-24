import type { BookBorrowed } from './events'

export const MOST_OPEN_LOANS = 3
const LOAN_DAYS = 21

/** A value: replaced, never changed. */
export type OpenLoan = { readonly copyId: string; readonly due: string }

export class LoanRefused extends Error {}

/** The root of the Member aggregate. Open loans are reached only through it. */
export class Member {
  private readonly recorded: BookBorrowed[] = []

  constructor(
    readonly id: string,
    readonly version: number,
    private loans: readonly OpenLoan[],
  ) {}

  get openLoans() {
    return this.loans
  }

  borrowCopy(copyId: string, today: string) {
    if (this.loans.some((loan) => loan.due < today)) throw new LoanRefused('A loan is overdue. Return it first.')
    if (this.loans.length >= MOST_OPEN_LOANS) throw new LoanRefused(`A member may have ${MOST_OPEN_LOANS} open loans.`)
    const due = addDays(today, LOAN_DAYS)
    this.loans = [...this.loans, { copyId, due }]
    this.recorded.push({ type: 'BookBorrowed', memberId: this.id, copyId, due })
  }

  takeRecordedEvents() {
    return this.recorded.splice(0)
  }
}

const addDays = (day: string, n: number) => new Date(Date.parse(day) + n * 86_400_000).toISOString().slice(0, 10)
