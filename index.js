
require('dotenv').config();

const {
  Client,
  GatewayIntentBits,
  ActivityType,
  Events,
  REST,
  Routes,
  SlashCommandBuilder
} = require('discord.js');

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.CLIENT_ID;
const guildId = process.env.GUILD_ID;

const commands = [
  new SlashCommandBuilder()
    .setName('help')
    .setDescription('Show TCF bot commands'),

  new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Check TCF bot status')
].map(command => command.toJSON());

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once(Events.ClientReady, bot => {
  console.log(`TCF ONLINE: ${bot.user.tag}`);

  bot.user.setActivity('TCF ON TOP', {
    type: ActivityType.Playing
  });
});

client.on(Events.MessageCreate, async message => {
  if (message.author.bot) return;

  if (message.content === '!ping') {
    await message.reply('TCF BOT IS ONLINE 🔵⚫');
  }
});

client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'ping') {
    await interaction.reply('TCF BOT IS ONLINE 🔵⚫');
  }

  if (interaction.commandName === 'help') {
    await interaction.reply({
      content:
        '**🔵 TCF BOT COMMANDS ⚫**\n\n' +
        '`/ping` - Check bot status\n' +
        '`/help` - Show commands\n' +
        '`!ping` - Check bot status',
      ephemeral: true
    });
  }
});

async function startBot() {
  const rest = new REST({ version: '10' }).setToken(token);

  await rest.put(
    Routes.applicationGuildCommands(clientId, guildId),
    { body: commands }
  );

  console.log('TCF SLASH COMMANDS REGISTERED!');

  await client.login(token);
}

startBot().catch(console.error);
