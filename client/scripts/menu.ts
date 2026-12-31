import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { GenerateErrorTemplate } from "./generate-error-template";

// Import your other scripts here
// import { runErrorTemplate } from "./generate-errors.js";
// import { runOtherTool } from "./other-tool.js";

const tools: Record<string, { name: string; run: (rl: readline.Interface) => Promise<void> }> = {
  "1": {
    name: "Generate Error Template",
    run: async (rl) => {
      const answer = await rl.question("Enter length: ");
      const length = Number(answer);

      if (!Number.isInteger(length) || length <= 0) {
        console.error("Invalid number.");
        return;
      }

      const template = GenerateErrorTemplate(length)

      console.log(template);
    },
  },
  "2": {
    name: "Second Script",
    run: async () => {
      console.log("Running script 2...");
    },
  },
};

async function main() {
  const rl = readline.createInterface({ input, output });

  console.log("\nChoose a script:");
  for (const [key, tool] of Object.entries(tools)) {
    console.log(`  [${key}] ${tool.name}`);
  }

  const choice = (await rl.question("\n> ")).trim();
  const selected = tools[choice];

  if (!selected) {
    console.error("Invalid choice.");
    rl.close();
    process.exit(1);
  }

  await selected.run(rl);
  rl.close();
}

main();
