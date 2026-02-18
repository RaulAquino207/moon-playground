import { Test, TestingModule } from '@nestjs/testing';
import { SseTestService } from './sse-test.service';

describe('SseTestService', () => {
  let service: SseTestService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SseTestService],
    }).compile();

    service = module.get<SseTestService>(SseTestService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
