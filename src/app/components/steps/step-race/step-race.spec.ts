import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepRace } from './step-race';

describe('StepRace', () => {
  let component: StepRace;
  let fixture: ComponentFixture<StepRace>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepRace],
    }).compileComponents();

    fixture = TestBed.createComponent(StepRace);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
