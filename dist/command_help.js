export async function commandHelp(state) {
    let logs = "";
    for (const command in state.commands) {
        const log = state.commands[command];
        logs += `\n ${log.name}:${log.description}`;
    }
    console.log(`Usage: \n ${logs}`);
}
