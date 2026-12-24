import type { Db } from '../http/db'
import type { BookBorrowed } from '../lending/domain/events'

/** The catalogue's own record of a copy: on the shelf, or on loan until a day. */
export const markCopyOnLoan = (db: Db) => async (event: BookBorrowed) => {
  await db.transaction((tx) => tx.execute("update copies set state = 'on loan', due = $2 where id = $1", [event.copyId, event.due]))
}
