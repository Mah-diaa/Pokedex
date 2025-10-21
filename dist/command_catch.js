export async function commandCatch(state, ...pokemon) {
    const api = state.api;
    const toCatch = pokemon[0];
    try {
        const data = await api.catchPokemond(toCatch);
        const pName = data.name;
        const pExp = data.base_experience;
        let ranFactor = pExp % 10;
        let chance = Math.floor(Math.random() * 2);
        while (ranFactor !== 0 && chance) {
            chance = Math.floor(Math.random() * 2);
            ranFactor--;
        }
        console.log(`Throwing a Pokeball at ${pName}...`);
        if (chance) {
            console.log(`${pName} was caught!)`);
            state.pokedex[pName] = data;
        }
        else {
            console.log(`${pName} escaped!)`);
        }
    }
    catch (e) {
        console.log("Pokemon doesn't exist!");
    }
}
