import { createInterface } from "readline";
import {inputValidation} from "./helpers/input.helper.ts";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("$ ", (answer) => {
  inputValidation(answer)
  rl.close();
});
