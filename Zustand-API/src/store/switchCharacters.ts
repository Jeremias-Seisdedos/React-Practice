import { create } from "zustand";
import type { Character } from "../types/charactersTypes";


const API_URL = import.meta.env.VITE_API_URL;
if (!API_URL) {
  throw new Error("La variable de entorno no está definida");
}

interface CharactersState {
  characters: Character[];
  fetchCharacters: () => Promise<void>;
}

export const useCharactersStore = create<CharactersState>((set) => 
{
    return {
        characters: [],
        fetchCharacters: async () =>
        {
            const response = await fetch(API_URL);
            
            const data = await response.json();

            set({characters: data.items});
        }
    }
})
