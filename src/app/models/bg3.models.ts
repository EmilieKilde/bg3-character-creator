export interface ApiRef{
    index: string;
    name: string;
    url: string;
}

export interface AbilityBonus{
    ability_Score: ApiRef;
    bonus: number;
}

export interface DndClass{
    index: string;
    name: string;
    hit_die: number;
    saving_throws: ApiRef[];
    proficiencies: ApiRef[];
}

export interface Race{
    index: string;
    name: string;
    speed: number;
    size: string;
    ability_bonuses: AbilityBonus[];
    traits: ApiRef[];
    languages: ApiRef[];
}

export interface Background{
    index: string;
    name: string;
    feature: {name: string; desc: string[]};
    starting_proficiencies: ApiRef[];
    language_options?: {choose: number};
}

export interface AbilityStat{
    name: string;
    value: number;
}

export interface Character{
    name: string;
    race: Race | null;
    dndClass: DndClass | null;
    background: Background | null;
    alignment: string;
    stats: AbilityStat[];
}