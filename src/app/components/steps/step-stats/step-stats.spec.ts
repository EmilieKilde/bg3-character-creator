import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepStats } from './step-stats';

describe('StepStats', () => {
  let component: StepStats;
  let fixture: ComponentFixture<StepStats>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepStats],
    }).compileComponents();

    fixture = TestBed.createComponent(StepStats);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
