import type { Member } from './member'

export interface MemberRepository {
  memberOfId(id: string): Promise<Member>
  save(member: Member): Promise<void>
}
