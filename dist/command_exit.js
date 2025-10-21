export async function commandExit(state) {
    console.log("\n Closing the Pokedex... Goodbye!");
    state.interface.close();
    process.exit(0);
}
