
const { REST, Routes, SlashCommandBuilder } = require('discord.js');

const commands = [
  new SlashCommandBuilder()
    .setName('help')
    .setDescription('Show TCF commands'),
  new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Check bot status')
].map(command => command.toJSON());

const rest = new REST({ version: '10' })
  .setToken(process.env.DISCORD_TOKEN);

rest.put(
  Routes.applicationGuildCommands(
    process.env.CLIENT_ID,
    process.env.GUILD_ID
  ),
  { body: commands }
).then(() => {
  console.log('TCF commands registered!');
}).catch(console.error);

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
    type: });

client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;

  if (message.content === '!ping') {
    message.reply('TCF BOT IS ONLINE 🔵⚫'); 🔵⚫');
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

const { REST, Routes, SlashCommandBuilder } = require('discord.js');

const commands = [
  new SlashCommandBuilder()
    .setName('help')
    .setDescription('Show TCF bot commands'),

  new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Check if TCF bot is online')
].map(command => command.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log('Registering TCF commands...');

    await rest.put(
      Routes.applicationGuildCommands(
        process.env.CLIENT_ID,
        process.env.GUILD_ID
      ),
      { body: commands }
    );

    console.log('TCF commands registered!');
  } catch (error) {
    console.error(error);
  }
})();
client.login(process.env.DISCORD_TOKEN);

