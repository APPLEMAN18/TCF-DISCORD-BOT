
require('dotenv').config();

const {
  Client,
  GatewayIntentBits,
  ActivityType,
  Events
} = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once(Events.ClientReady, (bot) => {
  console.log(`TCF ONLINE: ${bot.user.tag}`);

  bot.user.setActivity('TCF ON TOP', {
    type: ActivityType.Playing
  });
});

client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;

  if (message.content === '!ping') {
    message.reply('TCF BOT IS ONLINE 🔵⚫');
  }
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'ping') {
    await interaction.reply('TCF BOT IS ONLINE 🔵⚫');
  }

  if (interaction.commandName === 'help') {
    await interaction.reply({
      content: '**🔵 TCF BOT COMMANDS ⚫**\n\n`/ping` - Check bot status\n`/help` - Show commands',
      ephemeral: true
    });
  }
});

client.login(process.env.DISCORD_TOKEN);

