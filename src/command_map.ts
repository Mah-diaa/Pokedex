import type { State } from "./state.js";

export async function commandMapForward(state: State) {
  const locations = await state.api.fetchLocations(state.nextLocUrl);

  state.nextLocUrl = locations.next;
  state.prevLocUrl = locations.previous;

  for (const loc of locations.results) {
    console.log(loc.name);
  }
}

export async function commandMapBack(state: State) {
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
