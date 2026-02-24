const { Client, GatewayIntentBits, PermissionFlagsBits } = require('discord.js');
const express = require('express');

// إعداد سيرفر الويب لتفادي خطأ status 1 في Render
const app = express();
app.get('/', (req, res) => res.send('RFI Bot is Live! 🚀'));
app.listen(3000, () => console.log('Web Server ready on port 3000'));

// إعداد البوت مع التوكن و ID الخاص بك
const TOKEN = 'MTQ3NTYwMzA0MTEyOTMzMjgzOA.GZs51_.1X6GGgqW7zDe9kViKEa-hKpV62ru2xIQJRgt7k';
const CLIENT_ID = '1475603041129332838';

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

client.on('ready', () => {
    console.log(`✅ البوت جاهز! سجل الدخول باسم: ${client.user.tag}`);
    console.log(`🆔 ID البوت: ${CLIENT_ID}`);
});

// مثال لأمر تشغيلي (ping) للتأكد من الاستجابة
client.on('messageCreate', (message) => {
    if (message.content === '!ping') {
        message.reply('🏓 Pong! البوت شغال تمام على Render');
    }
});

client.login(TOKEN);