import { createInterface } from "readline";
import {inputValidation, trimCommand, trimInput} from "./helpers/input.helper.ts";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const startTerminal= () => {
  rl.question("$ ", (answer) => {
    const command = trimCommand(answer);
    const trimmedInput = trimInput(command, answer);
    if (command.toLowerCase() === 'exit') {
      rl.close();
      return;
    }
    inputValidation(command, trimmedInput);
    startTerminal();
  });
}

startTerminal();
