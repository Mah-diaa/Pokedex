//code needed to create interface
//
export function cleanInput(input) {
    return input
        .toLowerCase()
        .trim()
        .split(" ")
        .filter((elem) => elem !== "");
}
export function startREPL(state) {
    console.log("Welcome to the Pokedex!");
    const stateInterface = state.interface;
    stateInterface.prompt();
    stateInterface.on("line", async (line) => {
        let command = "";
        let rest;
        const arr = cleanInput(line);
        [command, ...rest] = arr;
        const comList = state.commands;
        if (command in comList) {
            await comList[command].callback(state, ...rest);
        }
        else {
            console.log("Unknown command");
        }
        stateInterface.prompt();
    });
}
