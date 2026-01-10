export function inputValidation(userInput:string) {
    switch(userInput) {
        case 'ls':
            console.log('Listing files...');
            break;
        case 'cd':
            console.log('Changing directory...');
            break;
        case 'exit':
            break;
        default:
            console.log(`${userInput}: command not found`);
            break;
    }
}