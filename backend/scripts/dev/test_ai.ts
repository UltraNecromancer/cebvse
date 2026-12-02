// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { checkAIHealth } from "./src/analysis/ai_client";

async function main() {
  console.log("Testing AI Health...");
  try {
    const health = await checkAIHealth();
    console.log("AI Health:", health);
  } catch (e) {
    console.error("AI Service Error:", e);
  }
}

main();
