import { markCopyOnLoan } from '../catalogue/mark-copy-on-loan'
import { BorrowBook } from '../lending/application/borrow-book'
import { LoanRefused } from '../lending/domain/member'
import { EventPublisher } from '../lending/infrastructure/event-publisher'
import { SqlMemberRepository } from '../lending/infrastructure/sql-member-repository'
import type { Db } from './db'

/** POST /members/:memberId/loans  { "copyId": "..." } */
export function loansRoute(db: Db) {
  const events = new EventPublisher()
  events.subscribe(markCopyOnLoan(db))
  const borrowBook = new BorrowBook(new SqlMemberRepository(db), events)

  return async (memberId: string, body: { copyId: string }) => {
    try {
      await borrowBook.execute({ memberId, copyId: body.copyId, today: new Date().toISOString().slice(0, 10) })
      return { status: 201 }
    } catch (error) {
      if (error instanceof LoanRefused) return { status: 409, body: { reason: error.message } }
      throw error
    }
  }
}
