import type { Db } from '../../http/db'
import { Member, type OpenLoan } from '../domain/member'
import type { MemberRepository } from '../domain/member-repository'

export class SqlMemberRepository implements MemberRepository {
  constructor(private readonly db: Db) {}

  async memberOfId(id: string) {
    const [row] = await this.db.query('select version from members where id = $1', [id])
    const loans = await this.db.query('select copy_id, due from open_loans where member_id = $1', [id])
    return new Member(id, Number(row.version), loans.map((l): OpenLoan => ({ copyId: String(l.copy_id), due: String(l.due) })))
  }

  async save(member: Member) {
    await this.db.transaction(async (tx) => {
      const changed = await tx.execute('update members set version = version + 1 where id = $1 and version = $2', [member.id, member.version])
      if (changed === 0) throw new Error('Someone else changed this member. Load it again.')
      await tx.execute('delete from open_loans where member_id = $1', [member.id])
      for (const loan of member.openLoans) await tx.execute('insert into open_loans (member_id, copy_id, due) values ($1, $2, $3)', [member.id, loan.copyId, loan.due])
    })
  }
}
