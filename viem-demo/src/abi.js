import { readFileSync } from "node:fs";

const artifact = JSON.parse(
    readFileSync(
        new URL("../../contracts/out/ViemDemo.sol/ViemDemo.json", import.meta.url),
        "utf8"
    )
);

export const viemDemoAbi = artifact.abi;