const { Client } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
  puppeteer: {
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage"
    ]
  }
});

client.on('qr', qr => {
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
  console.log("Bot is ready!");
});

client.on('message', msg => {

  const text = msg.body.toLowerCase();

  if(text === "hi"){
    msg.reply("Hello 👋 Welcome to the bot");
  }

  if(text === "job"){
    msg.reply("Latest jobs: https://jobsfortripura.in");
  }

});

client.initialize();
