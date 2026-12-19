import { TestBed } from '@angular/core/testing';
import { BlopostService } from './blopost-service';

describe('BlopostService', () => {
  let service: BlopostService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BlopostService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
