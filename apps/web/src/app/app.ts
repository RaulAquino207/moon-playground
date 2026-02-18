import { HttpClient } from '@angular/common/http';
import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnDestroy, OnInit {
  private readonly http = inject(HttpClient);
  private eventSource?: EventSource;

  protected readonly apiBase = 'http://localhost:3000';
  protected readonly sseStatus = signal<'disconnected' | 'connected'>('disconnected');
  protected readonly healthStatus = signal('not checked');
  protected readonly lastPing = signal('');
  protected readonly events = signal<
    Array<{ id: number; message: string; timestamp: string }>
  >([]);

  protected readonly id = new Date().getTime();

  ngOnDestroy(): void {
    this.disconnect();
  }

  ngOnInit(): void {
    this.checkHealth();
    console.log(`Client initialized with id=${this.id}`);

  }

  connect(): void {
    if (this.eventSource) {
      return;
    }

    this.eventSource = new EventSource(`${this.apiBase}/sse/connect?id=${this.id}`);
    this.sseStatus.set('connected');

    this.eventSource.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data) as {
          id: number;
          message: string;
          timestamp: string;
        };
        this.events.update((current) => [parsed, ...current].slice(0, 20));
      } catch {
        // Ignore invalid payloads.
      }
    };

    this.eventSource.onerror = () => {
      this.sseStatus.set('disconnected');
    };
  }

  disconnect(): void {
    this.eventSource?.close();
    this.eventSource = undefined;
    this.sseStatus.set('disconnected');
  }

  checkHealth(): void {
    this.http
      .get<{ status: string; service: string }>(`${this.apiBase}/sse/health`)
      .subscribe({
        next: (response) => this.healthStatus.set(`${response.status} (${response.service})`),
        error: () => this.healthStatus.set('health check failed'),
      });
  }

  sendPing(): void {
    this.http
      .post<{ ok: true; id: number }>(`${this.apiBase}/sse/ping`, {
        message: 'Ping sent from Angular',
        id: this.id.toString(),
      })
      .subscribe({
        next: (response) => this.lastPing.set(`Ping sent with id ${response.id}`),
        error: () => this.lastPing.set('Failed to send ping'),
      });
  }
}
