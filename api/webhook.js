
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).send("KAVEN TRADER PRO is online.");
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;

  if (!token) {
    return res.status(500).send("Bot token is not configured.");
  }

  const message = req.body?.message;
  const chatId = message?.chat?.id;
  const command = message?.text?.trim().split(" ")[0];

  if (!chatId || !command) {
    return res.status(200).send("OK");
  }

  let reply = "Unknown command. Try /start or /status.";

  if (command === "/start") {
    reply = "Welcome to KAVEN TRADER PRO! 📊\n\nYour trading assistant is being set up.\n\nMarkets: Forex, Gold and Crypto.\n\nSignals only. You approve every trade.";
  }

  if (command === "/status") {
    reply = "KAVEN TRADER PRO is online. ✅\n\nMarket scanning is not connected yet. No trades are being executed.";
  }

  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: reply
    })
  });

  return res.status(200).send("OK");
}
