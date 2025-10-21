import { createInterface, type Interface } from "readline";
import { commandHelp } from "./command_help.js";
import { commandExit } from "./command_exit.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";
import { commandMapForward, commandMapBack } from "./command_map.js";
import { explore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { inspect } from "util";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "lists locations",
      callback: commandMapForward,
    },
    mapb: {
      name: "mapb",
      description: "lists previous locations",
      callback: commandMapBack,
    },
    explore: {
      name: "explore",
      description: "lists pokemon in location",
      callback: explore,
    },
    catch: {
      name: "catch",
      description: "try to catch a pokemon",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "inspect a pokemon in your pokedex",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "inspet he pokemon you caught",
      callback: commandPokedex,
    },
    // can add more commands here
  };
}

export type State = {
  interface: Interface;
  commands: Record<string, CLICommand>;
  api: PokeAPI;
  nextLocUrl: string;
  prevLocUrl: string;
  pokedex: Record<string, Pokemon>;
};

export function initState(): State {
  const stateInterface = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "pokedex >",
  });

  const rl: State = {
    interface: stateInterface,
    commands: getCommands(),
    api: new PokeAPI(5000),
    nextLocUrl: "",
    prevLocUrl: "",
    pokedex: {},
  };

  return rl;
}
