import { TestBed } from '@angular/core/testing';

import { Bg3Api } from './bg3-api';

describe('Bg3Api', () => {
  let service: Bg3Api;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Bg3Api);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
