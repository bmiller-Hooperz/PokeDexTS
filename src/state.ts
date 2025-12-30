import { createInterface, type Interface } from "readline";
import { getCommands } from "./repl.js";
import { PokeAPI, PokemonInfo } from "./PokeAPI.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
}

export type State = {
rl: Interface;
commands: Record<string, CLICommand>;
pokeAPI: PokeAPI;
nextLocationsURL: string | null;
prevLocationsURL: string| null;
Pokedex: Record<string, PokemonInfo> 
}


export const initState = (): State =>
{
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  return {
    rl,
    commands: getCommands(),
    pokeAPI: new PokeAPI(),
    nextLocationsURL: null,
    prevLocationsURL: null,
    Pokedex: {}
  }
}