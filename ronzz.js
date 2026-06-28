const { spawn } = require('child_process');

const RESTART_DELAY = 2000; // 2 detik

function start() {
  console.log("[RUNNER] Menjalankan bot...");

  const bot = spawn("node", ["main.js"], {
    stdio: "inherit"
  });

  bot.on("exit", (code, signal) => {
    console.log(`[RUNNER] Bot berhenti (code=${code}, signal=${signal})`);

    console.log(`[RUNNER] Restart dalam ${RESTART_DELAY / 1000}s...\n`);
    setTimeout(start, RESTART_DELAY);
  });
}

start();