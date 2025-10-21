import { State } from "./state";

export async function explore(state: State, ...args: string[]) {
  const api = state.api;

  const locData = await api.fetchLocation(args[0]);
  const pokeList = locData.pokemon_encounters;

  console.log(`Exploring ${args}`);

  console.log(`found pokemon:`);
  for (const encounter of pokeList) {
    console.log(`-${encounter.pokemon.name}`);
  }
}
