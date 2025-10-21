import { CLICommand, State } from "./state.js";

export async function commandHelp(state: State) {
  let logs: string = "";

  for (const command in state.commands) {
    const log = state.commands[command];
    logs += `\n ${log.name}:${log.description}`;
  }

  console.log(`Usage: \n ${logs}`);
}
