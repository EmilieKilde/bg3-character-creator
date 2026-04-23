import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepClass } from './step-class';

describe('StepClass', () => {
  let component: StepClass;
  let fixture: ComponentFixture<StepClass>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepClass],
    }).compileComponents();

    fixture = TestBed.createComponent(StepClass);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
