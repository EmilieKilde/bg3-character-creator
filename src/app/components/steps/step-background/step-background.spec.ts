import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepBackground } from './step-background';

describe('StepBackground', () => {
  let component: StepBackground;
  let fixture: ComponentFixture<StepBackground>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepBackground],
    }).compileComponents();

    fixture = TestBed.createComponent(StepBackground);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
