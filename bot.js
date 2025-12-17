const fs = require('fs');
const path = require('path');
const { Client, GatewayIntentBits, Collection, Partials } = require('discord.js');
const config = {
  token: process.env.DISCORD_TOKEN,
  canalOrigenID: process.env.CANAL_ORIGEN_ID,
  canalDestinoID: process.env.CANAL_DESTINO_ID,
  canalModeracionID: process.env.CANAL_MODERACION_ID
};


const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction]
});

// Colección de comandos
client.commands = new Collection();

// Cargar comandos automáticamente
const commandFiles = fs.readdirSync('./commands').filter(file => file.endsWith('.js'));
console.log('🔍 Cargando comandos...');
for (const file of commandFiles) {
  const command = require(`./commands/${file}`);
  client.commands.set(command.name, command);
  console.log(`✅ Comando cargado: ${command.name}`);
}

// Cargar eventos automáticamente
const eventFiles = fs.readdirSync('./events').filter(file => file.endsWith('.js'));
console.log('\n🔍 Cargando eventos...');
for (const file of eventFiles) {
  const event = require(`./events/${file}`);
  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args, client, config));
  } else {
    client.on(event.name, (...args) => event.execute(...args, client, config));
  }
  console.log(`✅ Evento cargado: ${event.name}`);
}

client.once('ready', () => {
  console.log(`\n🤖 Bot conectado como ${client.user.tag}`);
});

client.login(process.env.DISCORD_TOKEN || config.token);

