import { Test, TestingModule } from '@nestjs/testing';
import { SseTestController } from './sse-test.controller';
import { SseTestService } from './sse-test.service';

describe('SseTestController', () => {
  let controller: SseTestController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SseTestController],
      providers: [SseTestService],
    }).compile();

    controller = module.get<SseTestController>(SseTestController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
