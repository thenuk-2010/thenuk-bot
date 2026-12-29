const fs = require('fs');
if (fs.existsSync('config.env')) require('dotenv').config({ path: './config.env' });

function convertToBool(text, fault = 'true') {
    return text === fault ? true : false;
}
module.exports = {
SESSION_ID: process.env.SESSION_ID || "",
ALIVE_IMG: process.env.ALIVE_IMG || "https://github.com/thenuk-2010/thenuk-bot/blob/main/images/1798060596969.jpg?raw=true",
ALIVE_MSG: process.env.ALIVE_MSG || "*Hello👋 THENUK-MD Is Alive Now😍*",
BOT_OWNER: '94765403652',  // Replace with the owner's phone number



};
