import { createInterface } from "readline";
import {inputValidation} from "./helpers/input.helper.ts";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const startTerminal= () => {
  rl.question("$ ", (answer) => {
    if (answer.toLowerCase() === 'exit') {
      inputValidation(answer)
      rl.close();
      return;
    }
    inputValidation(answer);

    startTerminal();
  });
}

startTerminal();
