import { Location, PokemonInfo, Stat } from "./PokeAPI.js";
import { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[])
{
    if(args[0] in state.Pokedex)
    {
        const pokemon = state.Pokedex[args[0]]
        console.log("HE IS IN HERE!")
        console.log(`Name: ${pokemon.name}`)
        console.log(`Height: ${pokemon.height}`)
        console.log(`Weight: ${pokemon.weight}`)
        console.log(`Stats:`)
        for( const s of pokemon.stats)
        {
            console.log(`-${s.stat.name}: ${s.base_stat}`)
        }
        console.log("Types:")
         for( const t of pokemon.types)
        {
            console.log(`- ${t.type.name}`)
        }
    }
    else{
        console.log("you have not caught that pokemon")
    }

    
}
// Pokedex > inspect pidgey
// you have not caught that pokemon
// Pokedex > catch pidgey
// Throwing a Pokeball at pidgey...
// pidgey was caught!
// Pokedex > inspect pidgey
// Name: pidgey
// Height: 3
// Weight: 18
// Stats:
//   -hp: 40
//   -attack: 45
//   -defense: 40
//   -special-attack: 35
//   -special-defense: 35
//   -speed: 56
// Types:
//   - normal
//   - flying