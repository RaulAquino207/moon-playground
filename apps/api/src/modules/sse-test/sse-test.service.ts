import { Injectable } from '@nestjs/common';
import { MessageEvent } from '@nestjs/common';
import { Observable, Subject } from 'rxjs';

export interface Client {
  subject: Subject<MessageEvent>;
  eventId: number;
}

@Injectable()
export class SseTestService {
  private readonly stream = new Subject<MessageEvent>();
  private readonly clients = new Map<string, Client>();

  getHealth(): { status: 'ok'; service: string } {
    return {
      status: 'ok',
      service: 'sse-test',
    };
  }

  connect(id: string): Observable<MessageEvent> {
    console.log(`New SSE connection established${id ? ` (id=${id})` : ''}`);

    if (!this.clients.has(id)) {
      this.clients.set(id, { subject: new Subject<MessageEvent>(), eventId: 0 });
    }
    return this.clients.get(id)!.subject.asObservable();
  }

  ping(message: string, id: string): { ok: true; id: number } {
    console.log(`Received ping${id ? ` from client id=${id}` : ''}${message ? ` with message="${message}"` : ''}`);

    if (id && this.clients.has(id)) {
      const client = this.clients.get(id)!;
      client.eventId += 1;
      client.subject.next({
        data: {
          id: client.eventId,
          message: message ?? 'Manual ping',
          timestamp: new Date().toISOString(),
        },
      });
    }

    return { ok: true, id: this.clients.get(id)?.eventId ?? 0 };
  }
}
