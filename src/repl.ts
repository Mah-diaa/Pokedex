//code needed to create interface
//

import { log } from "node:console";
import { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((elem) => elem !== "");
}

export function startREPL(state: State) {
  console.log("Welcome to the Pokedex!");

  const stateInterface = state.interface;

  stateInterface.prompt();
  stateInterface.on("line", async (line) => {
    let command: string = "";
    let rest: string[];
    const arr = cleanInput(line);

    [command, ...rest] = arr;
    const comList = state.commands;

    if (command in comList) {
      await comList[command].callback(state, ...rest);
    } else {
      console.log("Unknown command");
    }

    stateInterface.prompt();
  });
}
