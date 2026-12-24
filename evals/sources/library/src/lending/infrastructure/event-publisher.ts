import type { BookBorrowed } from '../domain/events'

type Handler = (event: BookBorrowed) => Promise<void>

export class EventPublisher {
  private readonly handlers: Handler[] = []

  subscribe(handler: Handler) {
    this.handlers.push(handler)
  }

  async publish(event: BookBorrowed) {
    for (const handle of this.handlers) await handle(event)
  }
}
