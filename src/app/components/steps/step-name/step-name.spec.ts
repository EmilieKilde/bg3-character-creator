import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepName } from './step-name';

describe('StepName', () => {
  let component: StepName;
  let fixture: ComponentFixture<StepName>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepName],
    }).compileComponents();

    fixture = TestBed.createComponent(StepName);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
