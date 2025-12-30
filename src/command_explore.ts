import { Location } from "./PokeAPI.js";
import { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[])
{
    const location: Location = await state.pokeAPI.fetchLocation(args[0]);

    const names = location.pokemon_encounters


    for(const n of names)
    {
        console.log(n.pokemon.name)
    }

    
}
