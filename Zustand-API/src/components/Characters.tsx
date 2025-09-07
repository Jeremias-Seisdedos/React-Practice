import { useEffect } from "react";
import { useCharactersStore } from "../store/switchCharacters";
import type { Character } from "../types/charactersTypes";

export const Characters = () => {
    const { characters, fetchCharacters } = useCharactersStore();

    useEffect(() => {
        fetchCharacters();
    }, [fetchCharacters]);
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 min-h-screen p-4 justify-items-center items-center bg-gradient-to-br 
            from-gray-900 
            via-indigo-800 
            to-blue-900 ">
            {characters.map((character: Character) => (
                <div key={character.id} className=" hover:scale-95 transition-transform duration-300 border border-sky-300 rounded-xl w-80  h-120  p-6 border-box overflow-hidden flex flex-col flex-wrap items-center justify-center bg-gradient-to-br 
            from-gray-900 
            via-gray-700
            to-blue-900 " >
                    <img src={character.image} alt={character.name} className="w-32 h-32 rounded-full border-4 border-indigo-400 shadow-lg mb-4 object-contain bg-gray-900 " />
                    <h2 className="text-white font-bold p-5 text-2xl ">{character.name}</h2>
                    <h3 className="text-indigo-200 font-extrabold text-lg italic mb-2">{character.race}</h3>

                    <div className="w-full flex flex-col gap-1 text-gray-200 text-sm">
                        {character.ki && (
                            <div>
                                <span className="font-semibold text-indigo-200">Ki:</span> {character.ki}
                            </div>
                        )}
                        {character.maxKi && (
                            <div>
                                <span className="font-semibold text-indigo-200">Max Ki:</span> {character.maxKi}
                            </div>
                        )}
                        {character.gender && (
                            <div>
                                <span className="font-semibold text-indigo-200">Género:</span> {character.gender}
                            </div>
                        )}
                        {character.affiliation && (
                            <div>
                                <span className="font-semibold text-indigo-200">Afiliación:</span> {character.affiliation}
                            </div>
                        )}
                    </div>
                    {character.description && (
                        <p className="mt-3 text-gray-400 text-xs text-center line-clamp-3">{character.description}</p>
                    )}
                </div>
            ))}
        </div>
    );
};


