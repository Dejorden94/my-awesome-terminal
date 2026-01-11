const commands = ['cd', 'ls', 'echo', 'exit', 'type'];

export class Command {
    executeEcho(input: string[]) {
        const fullMessage = input.join(' ');
        console.log(fullMessage);
    }
    executeCd() {
        console.log('cd command executed');
    }
    executeLs() {
        console.log('ls command executed');
    }
    executeType(userInputArray: string[]) {
        if(userInputArray.length === 1) {
            console.log('provide a command');
            return;
        }
        if(checkBultinCommand(userInputArray[1])) {
            console.log(`${userInputArray[1]}: not found`)
            return;
        }
        console.log(`${userInputArray[1]} is a shell builtin`);
    }
}

function checkBultinCommand(command: string) {
    return !commands.includes(command);
}