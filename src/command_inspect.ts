import { Pokemon } from "./pokeapi";
import { State } from "./state";

export async function commandInspect(state: State, ...pokemon: string[]) {
  const api = state.api;
  const pokemonName = pokemon[0];

  if (pokemonName in state.pokedex) {
    const data = await api.catchPokemond(pokemonName);
    console.log("Name:", data.name);
    console.log("Height:", data.height);
    console.log("Weight:", data.weight);
    console.log("Stats:");
    for (const stat of data.stats) {
      console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
    }
    console.log("Types:");
    for (const typeInfo of data.types) {
      console.log("  -", typeInfo.type.name);
    }
  } else {
    console.log("you have not caught that pokemon");
  }
}
