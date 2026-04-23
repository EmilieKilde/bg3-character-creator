import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StepBackground } from '../steps/step-background/step-background';
import { StepClass } from '../steps/step-class/step-class';
import { StepName } from '../steps/step-name/step-name';
import { StepRace } from '../steps/step-race/step-race';
import { StepStats } from '../steps/step-stats/step-stats';
import { StepSummary } from '../steps/step-summary/step-summary';


//Shell component wizard that manages which step is active and renders the correct step component


export const STEPS = ['Name', 'Race', 'Class', 'Background', 'Ability Scores', 'Summary'];
@Component({
  selector: 'app-wizard',
  standalone: true,
  imports: [CommonModule, StepRace, StepName, StepClass, StepBackground, StepStats, StepSummary],
  templateUrl: './wizard.component.html'
})

export class WizardComponent {
  steps = STEPS;
  //what step is currently visible - tracker
  currentStep = signal(0);

  next(){
    //Dont go past the last step:
    this.currentStep.update(s=> Math.min(s + 1, this.steps.length - 1));
  }

  back(){
    //dont go below step 0:
    this.currentStep.update(s=> Math.max(s - 1, 0));
  }


}
