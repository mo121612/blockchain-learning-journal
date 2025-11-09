import { ethers } from "ethers";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Fix for __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

  const privateKey =
    "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";
  const wallet = new ethers.Wallet(privateKey, provider);

  const artifactPath = path.join(
    __dirname,
    "../artifacts/contracts/HelloWorld.sol/HelloWorld.json"
  );
  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));

  const factory = new ethers.ContractFactory(
    artifact.abi,
    artifact.bytecode,
    wallet
  );

  const contract = await factory.deploy("Hello, Hardhat!");
  await contract.waitForDeployment();

  console.log(`✅ HelloWorld deployed to: ${await contract.getAddress()}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
