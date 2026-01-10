export function inputValidation(command:string, userInput:string) {
    switch(command) {
        case 'ls':
            console.log('Listing files...');
            break;
        case 'cd':
            console.log('Changing directory...');
            break;
        case 'echo':
            console.log(userInput);
            break;
        case 'exit':
            break;
        default:
            console.log(`${command}: command not found`);
            break;
    }
}