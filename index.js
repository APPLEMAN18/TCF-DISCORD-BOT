
require('dotenv').config();

const { Client, GatewayIntentBits, ActivityType } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`TCF ONLINE: ${client.user.tag}`);

  client.user.setActivity('TCF ON TOP', {
    type: ActivityType.Playing
  });
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  if (message.content === '!ping') {
    message.reply('TCF BOT IS ONLINE 🔵⚫');
  }
});

client.login(process.env.DISCORD_TOKEN);
