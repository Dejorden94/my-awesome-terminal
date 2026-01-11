import {createInterface} from "readline";
import {createInputArray, handleUserInput} from "./helpers/input.helper.ts";

const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
});

const startTerminal = () => {
    rl.question("$ ", (answer) => {
        const enteredValues = createInputArray(answer);
        if (enteredValues[0] === 'exit' && enteredValues.length === 1) {
            rl.close();
            return;
        }
        handleUserInput(enteredValues);
        startTerminal();
    });
}

startTerminal();
