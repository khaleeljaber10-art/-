const { Client, GatewayIntentBits, PermissionFlagsBits } = require('discord.js');
const express = require('express');

// إعداد سيرفر الويب لتفادي خطأ status 1 في Render
const app = express();
app.get('/', (req, res) => res.send('RFI Bot is Live! 🚀'));
app.listen(3000, () => console.log('Web Server ready on port 3000'));

// التوكن الجديد الذي أرسلته والـ ID الخاص بك
const TOKEN = 'MTQ3NTYwMzA0MTEyOTMzMjgzOA.Gczyvs.9ZXKztwQKP9NeDaeIL10qh2HbeLm5f4iHqCDJk';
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
    console.log(`✅ تم تسجيل الدخول بنجاح باستخدام التوكن الجديد!`);
    console.log(`🤖 اسم البوت: ${client.user.tag}`);
});

// أمر فحص الاستجابة
client.on('messageCreate', (message) => {
    if (message.content === '!ping') {
        message.reply('🏓 Pong! البوت يعمل الآن بالتوكن الصحيح.');
    }
});

client.login(token);
