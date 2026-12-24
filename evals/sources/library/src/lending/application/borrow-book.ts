import type { MemberRepository } from '../domain/member-repository'
import type { EventPublisher } from '../infrastructure/event-publisher'

export class BorrowBook {
  constructor(
    private readonly members: MemberRepository,
    private readonly events: EventPublisher,
  ) {}

  async execute(command: { memberId: string; copyId: string; today: string }) {
    const member = await this.members.memberOfId(command.memberId)
    member.borrowCopy(command.copyId, command.today)
    await this.members.save(member)
    for (const event of member.takeRecordedEvents()) await this.events.publish(event)
  }
}
