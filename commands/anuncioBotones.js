// commands/anuncioBotones.js
const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
  name: 'anunciobotones', // 👈 todo en minúsculas
  description: 'Envía un anuncio con botones al canal de anuncios',
  async execute(message, args, client, config) {
    const canalDestino = await client.channels.fetch(config.canalDestinoID);

    const contenido = args.join(' ');
    if (!contenido) {
      return message.reply('❌ Debes escribir el contenido del anuncio después del comando.');
    }

    const filaBotones = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId('interesa')
        .setLabel('✅ Me interesa')
        .setStyle(ButtonStyle.Success),
      new ButtonBuilder()
        .setCustomId('masinfo')
        .setLabel('📩 Quiero más info')
        .setStyle(ButtonStyle.Primary)
    );

    await canalDestino.send({
      content: contenido,
      components: [filaBotones]
    });

    message.reply('📢 Anuncio con botones enviado correctamente.');
  }
};
