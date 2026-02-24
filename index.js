const { Client, GatewayIntentBits, SlashCommandBuilder, Routes, REST } = require('discord.js');
const express = require('express');

// --- إعداد سيرفر الويب لمنع توقف البوت ---
const app = express();
const port = process.env.PORT || 8080;
app.get('/', (req, res) => res.send('Bot is Online! 🚀'));
app.listen(port, () => console.log(`Web server is running on port ${port}`));

// --- البيانات الخاصة بك ---
const token = "MTQ3NTYwMzA0MTEyOTMzMjgzOA.GOtquk.EriVwAyaWd1hsg6TKiJXKCAwKAQe4oZN2rzLRo";
const clientId = "1475603041129332838";

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

// --- تعريف الأوامر ---
const commands = [
  new SlashCommandBuilder().setName('ping').setDescription('سرعة البوت'),
  new SlashCommandBuilder().setName('server').setDescription('معلومات السيرفر'),
  new SlashCommandBuilder().setName('user').setDescription('معلوماتك')
].map(c => c.toJSON());

const rest = new REST({ version: '10' }).setToken(token);

// --- تسجيل الأوامر في ديسكورد ---
(async () => {
  try {
    await rest.put(
      Routes.applicationCommands(clientId),
      { body: commands }
    );
    console.log("✅ تم تسجيل أوامر الـ Slash بنجاح");
  } catch (err) {
    console.error("❌ خطأ في تسجيل الأوامر:", err);
  }
})();

client.once('ready', () => {
  console.log(`✅ تم تسجيل الدخول! البوت شغال باسم: ${client.user.tag}`);
});

// --- التعامل مع الأوامر ---
client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'ping')
    await interaction.reply('Pong 🏓');

  if (interaction.commandName === 'server')
    await interaction.reply(`اسم السيرفر: ${interaction.guild.name}`);

  if (interaction.commandName === 'user')
    await interaction.reply(`اسمك: ${interaction.user.username}`);
});

client.login(token);