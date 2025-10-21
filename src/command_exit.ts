import type { CLICommand, State } from "./state.ts";

export async function commandExit(state: State) {
  console.log("\n Closing the Pokedex... Goodbye!");
  state.interface.close();
  process.exit(0);
}
