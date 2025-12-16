const { EmbedBuilder } = require('discord.js');

module.exports = {
  name: 'info',
  description: 'Muestra información sobre el bot y el servidor',
  execute(message) {
    const embed = new EmbedBuilder()
      .setColor(0x00AEFF)
      .setTitle('📘 Información')
      .setDescription('Aquí tienes algunos datos útiles:')
      .addFields(
        { name: 'Servidor', value: `${message.guild.name}`, inline: true },
        { name: 'Miembros', value: `${message.guild.memberCount}`, inline: true },
        { name: 'Link para invitar', value: ' discord.gg/rXfmeZg 🧠', inline: false }
      )
      .setFooter({ text: '¡Siguenos en nuestras redes! • Manchi Army' })
      .setTimestamp();

    message.channel.send({ embeds: [embed] });
  }
};
