import { Injectable, signal, computed } from '@angular/core';
import { Character, AbilityStat } from '../models/bg3.models';

//Service that holds shared state of the character being build. Read from and write to

const STAT_NAMES = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];

@Injectable({providedIn: 'root'})
export class CharacterService{
    //signal make state change automatically propagate to template - shared UI state - any component reading character() will re-render automatikally when it change
    character = signal<Character>({
        name: '',
        race: null,
        dndClass: null,
        background: null,
        alignment: '',
        stats: []
    });

    update(partial: Partial<Character>){
        //Makes angular detect change properly
        this.character.update(c=> ({...c, ...partial}));
    }

    rollStats(): AbilityStat[]{
        //Generates the 6 ability scores from the D&D rules
        return STAT_NAMES.map(name => ({name, value: this.roll4d6DropLowest()}));
    }

    private roll4d6DropLowest(): number{
        //rol 4 dice(1-6)
        const dice = Array.from({length: 4}, () => Math.ceil(Math.random() * 6));
        //sprt descending - lowest value is last
        dice.sort((a, b) => b-a);
        //sum highest 3 and drop lowest 
        return dice[0] + dice[1] + dice[2]; 
    }

    modifier(score: number): string{
        //DnD modifier formula 
        const m = Math.floor((score-10)/2);

        return m >= 0 ? '+${m}' : '${m}';
    }
}