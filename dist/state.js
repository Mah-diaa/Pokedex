import { createInterface } from "readline";
import { commandHelp } from "./command_help.js";
import { commandExit } from "./command_exit.js";
import { PokeAPI } from "./pokeapi.js";
import { commandMapForward, commandMapBack } from "./command_map.js";
import { explore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
export function getCommands() {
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
export function initState() {
    const stateInterface = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "pokedex >",
    });
    const rl = {
        interface: stateInterface,
        commands: getCommands(),
        api: new PokeAPI(5000),
        nextLocUrl: "",
        prevLocUrl: "",
        pokedex: {},
    };
    return rl;
}
