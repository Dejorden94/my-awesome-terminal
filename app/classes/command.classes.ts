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
        console.log(`${userInputArray[1]} is a shell builtin`);
    }
}