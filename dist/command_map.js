export async function commandMapForward(state) {
    const locations = await state.api.fetchLocations(state.nextLocUrl);
    state.nextLocUrl = locations.next;
    state.prevLocUrl = locations.previous;
    for (const loc of locations.results) {
        console.log(loc.name);
    }
}
export async function commandMapBack(state) {
    if (!state.prevLocUrl) {
        console.log("you're on the first page");
    }
    const locations = await state.api.fetchLocations(state.prevLocUrl);
    state.nextLocUrl = locations.next;
    state.prevLocUrl = locations.previous;
    for (const loc of locations.results) {
        console.log(loc.name);
    }
}
