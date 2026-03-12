const { Client } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client();

client.on('qr', qr => {
    qrcode.generate(qr, {small:true});
});

client.on('ready', () => {
    console.log('Bot is ready!');
});

client.on('message', message => {

    let msg = message.body.toLowerCase();

    if(msg === "hi"){
        message.reply("Hello 👋 Welcome to our bot");
    }

    if(msg === "job"){
        message.reply("Latest Tripura Jobs: https://jobsfortripura.in");
    }

    if(msg === "help"){
        message.reply("Commands:\n1️⃣ hi\n2️⃣ job\n3️⃣ help");
    }

});

client.initialize();
