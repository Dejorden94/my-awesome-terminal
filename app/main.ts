import { createInterface } from "readline";
import {inputValidation} from "./helpers/input.helper.ts";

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

function trimCommand(userInput: string) {
  const firstSpaceIndex = userInput.indexOf(' ');
  if (firstSpaceIndex === -1) {
    return userInput;
  }
  return userInput.slice(0, (firstSpaceIndex));
}
function trimInput(command:string, userInput:string) {
  return userInput.slice(command.length + 1);
}