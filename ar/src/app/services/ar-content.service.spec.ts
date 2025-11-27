import { TestBed } from '@angular/core/testing';

import { ArContentService } from './ar-content.service';

describe('ArContentService', () => {
  let service: ArContentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ArContentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
