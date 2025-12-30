import  { createInterface } from "node:readline/promises";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { CLICommand, initState } from "./state.js";
import { commandMapBack, commandMapForward } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";


export function cleanInput(s: string): string[] {
  return s.trim().toLowerCase().split(" ");
}


export function getCommands(): Record<string,CLICommand>
{
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp
    },
    map: {
      name: "map",
      description:"Displays the next 20 locations in the Pokemon world",
      callback: commandMapForward
    },
    mapb: {
      name: "mapb",
      description:"Displays the previous 20 locations in the Pokemon world",
      callback: commandMapBack
    },
    explore: {
      name: "explore",
      description: "Gather more information about a specific location",
      callback: commandExplore
    },
    catch: {
      name: "catch",
      description: "Catch a Pokemon",
      callback: commandCatch
    },
    inspect: {
      name: "inspect",
      description: "Inspect a Pokemon in your Pokedex",
      callback: commandInspect
    },
    pokedex: {
      name: "pokedex",
      description: "View a list of your pokedex!",
      callback: commandPokedex
    }
  }
}

export function startRepl() {
  const state = initState()

  state.rl.prompt();

  state.rl.on("line", async (input: string) => {
    const cleaned = cleanInput(input);
    
    if (cleaned.length < 1) {
      state.rl.prompt();
      return;
    } 
    const commands =  state.commands
    const commandName = cleaned[0]
    const args = cleaned.slice(1)

    if(commands[commandName])
    {
      try{
         await commands[commandName].callback(state, ...args)
      }
      catch(err)
      {
        console.error((err as Error).message)
      }
     
    }else{
      console.log(`Unknown command: ${commandName}`)
    }

    state.rl.prompt();
  
  });
}
