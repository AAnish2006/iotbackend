const { sendTelegramMessage } = require("../services/telegramService");

async function handleMailAlert(req, res) {

    try {

        // Get device name from request (optional)
        const device = req.body.device || "mailbox";

        // Get current date and time
        const now = new Date();

        const date = now.toLocaleDateString();
        const time = now.toLocaleTimeString();

        // Telegram message
        const message = `📬 Mail arrived in your mailbox!

Device: ${device}
Date: ${date}
Time: ${time}`;

        // Send Telegram message
        await sendTelegramMessage(message);

        // Send API response
        res.send("Telegram alert sent");

    } catch (error) {

        console.error("Error sending alert:", error);

        res.status(500).send("Failed to send alert");

    }

}

module.exports = { handleMailAlert };