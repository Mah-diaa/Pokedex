export async function commandPokedex(state) {
    const pokedex = state.pokedex;
    console.log("Your Pokedex:");
    for (const item in pokedex) {
        console.log(`-${item}`);
    }
}
