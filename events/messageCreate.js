// events/messageCreate.js
const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
  name: 'messageCreate',
  async execute(message, client, config) {
    if (message.author.bot) return; // Ignorar otros bots

    // ----------------------------------------------------
    // 1️⃣ Detectar comandos con prefijo (!)
    // ----------------------------------------------------
    const prefix = '!';
    if (message.content.startsWith(prefix)) {
      const args = message.content.slice(prefix.length).trim().split(/ +/);
      const commandName = args.shift().toLowerCase();

      const command = client.commands.get(commandName);

      if (command) {
        try {
          console.log(`⚙️ Ejecutando comando: ${commandName}`);
          await command.execute(message, args, client, config);
        } catch (error) {
          console.error('❌ Error ejecutando comando:', error);
          message.reply('❌ Hubo un error ejecutando ese comando.');
        }
        return; // 👈 Salimos para que NO se reenvíe como anuncio
      } else {
        console.log(`⚠️ Comando desconocido: ${commandName}`);
        return; // También evitamos reenviarlo
      }
    }

    // ----------------------------------------------------
    // 2️⃣ Reenviar mensajes normales desde canal de origen
    // ----------------------------------------------------
    if (message.channel.id === config.canalOrigenID) {
      try {
        const canalDestino = await client.channels.fetch(config.canalDestinoID);

        // Si hay archivos adjuntos (fotos, videos, etc.)
        if (message.attachments.size > 0) {
          for (const archivo of message.attachments.values()) {
            await canalDestino.send({
              content: message.content || null,
              files: [archivo.url]
            });
          }
        } else {
          // Solo texto o enlaces
          await canalDestino.send({
            content: message.content
          });
        }

        console.log('📢 Anuncio reenviado correctamente (sin botones).');
      } catch (error) {
        console.error('❌ Error enviando anuncio:', error);
      }
    }
  }
};
