export interface Character {
    id: number;
    name: string;
    ki: string;
    race: string;
    image: string;
    maxKi?: string;
    gender?: string;
    description?: string;
    affiliation?: string;
    deletedAt?: string | null;
}