import { State } from "./state";

export async function commandPokedex(state: State) {
  const pokedex = state.pokedex;

  console.log("Your Pokedex:");

  for (const item in pokedex) {
    console.log(`-${item}`);
  }
}
