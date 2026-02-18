import { Body, Controller, Get, MessageEvent, Post, Query, Sse } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiProduces, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Observable } from 'rxjs';
import { SseTestService } from './sse-test.service';

@ApiTags('sse')
@Controller('sse')
export class SseTestController {
  constructor(private readonly sseTestService: SseTestService) {}

  @Get('health')
  @ApiOperation({ summary: 'SSE module health check' })
  health(): { status: 'ok'; service: string } {
    return this.sseTestService.getHealth();
  }

  @Sse('connect')
  @ApiOperation({ summary: 'Connect to the SSE stream' })
  @ApiQuery({ name: 'id', required: false, description: 'Client connection identifier' })
  @ApiProduces('text/event-stream')
  @ApiOkResponse({
    description: 'SSE stream (events are emitted on demand through /sse/ping)',
    schema: {
      type: 'string',
      example: 'data: {"id":1,"message":"Manual ping","timestamp":"2026-02-14T00:00:00.000Z"}\n\n',
    },
  })
  connect(@Query('id') id: string): Observable<MessageEvent> {
    return this.sseTestService.connect(id);
  }

  @Post('ping')
  @ApiOperation({ summary: 'Publish an event to the SSE stream' })
  ping(@Body() body: { message: string; id: string }): { ok: true; id: number } {
    return this.sseTestService.ping(body.message, body.id);
  }
}
