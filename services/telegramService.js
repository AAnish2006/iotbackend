const axios = require("axios");
const { BOT_TOKEN, CHAT_ID } = require("../config/config");

async function sendTelegramMessage(message){

    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

    await axios.post(url,{
        chat_id: CHAT_ID,
        text: message
    });

}

module.exports = { sendTelegramMessage };