import {Command} from "../classes/command.classes.ts";

const command = new Command();

export function commandCheck(inputCommand: string, userInputArray: string[]) {
    switch (inputCommand) {
        case 'ls':
            command.executeLs();
            break;
        case 'cd':
            command.executeCd();
            break;
        case 'echo':
            userInputArray.shift();
            command.executeEcho(userInputArray);
            break;
        case 'type':
            command.executeType(userInputArray);
            break;
        default:
            console.log(`${inputCommand}: command not found`);
            break;
    }
}

export function handleUserInput(userInput: string[]) {
        commandCheck(userInput[0], userInput);
}

export function createInputArray(userInput: string) {
    return userInput.split(' ');
}