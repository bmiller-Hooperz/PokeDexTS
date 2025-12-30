import { Location, PokemonInfo } from "./PokeAPI.js";
import { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[])
{
    const pokemon: PokemonInfo = await state.pokeAPI.fetchPokemon(args[0]);

    const base_experience = pokemon.base_experience

    const randomNumber = Math.random()* 100

    console.log(`Throwing a Pokeball at ${args[0]}...`)

    if(randomNumber>= base_experience)
    {
        console.log(`${args[0]} was caught!`)
        state.Pokedex[args[0]] = pokemon
    }
    else
    {
        console.log(`${args[0]} escaped!`)
    }

    
}
