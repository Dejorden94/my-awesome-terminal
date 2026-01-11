//TODO there must be a way to do this more efficiently
export function inputValidation(command:string, userInput:string) {
    switch(command) {
        case 'ls':
            if (userInputCheck(userInput)) {
                console.log('Listing files...');
                break;
            }
            logShellBuiltin(command);
            break;
        case 'cd':
            if (userInputCheck(userInput)) {
                console.log('Changing directory...');
                break;
            }
            logShellBuiltin(command);
            break;
        case 'echo':
            if (userInputCheck(userInput)) {
                console.log(userInput);
                break;
            }
            logShellBuiltin(command);
            break;
        default:
            console.log(`${command}: command not found`);
            break;
    }
}

export function trimCommand(userInput: string) {
    const firstSpaceIndex = userInput.indexOf(' ');
    if (firstSpaceIndex === -1) {
        return userInput;
    }
    return userInput.slice(0, (firstSpaceIndex));
}

export function trimInput(command:string, userInput:string) {
    return userInput.slice(command.length + 1);
}

function logShellBuiltin(command:string) {
    console.log(`${command} is a shell builtin`);
}

function userInputCheck(userInput:string) {
    return userInput.length > 0;
}