import { Module } from '@nestjs/common';
import { SseTestService } from './sse-test.service';
import { SseTestController } from './sse-test.controller';

@Module({
  controllers: [SseTestController],
  providers: [SseTestService],
})
export class SseTestModule {}
