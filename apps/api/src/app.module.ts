import { Module } from '@nestjs/common';
import { SseTestModule } from './modules/sse-test/sse-test.module';

@Module({
  imports: [SseTestModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
