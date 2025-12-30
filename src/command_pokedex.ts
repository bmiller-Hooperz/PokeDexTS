import { Location, PokemonInfo, Stat } from "./PokeAPI.js";
import { State } from "./state.js";

export async function commandPokedex(state: State, ...args: string[])
{
    console.log(`Your Pokedex:`)
    for (const pokemonName in state.Pokedex)
    {
        console.log(`- ${pokemonName}`)
    }
    
}
