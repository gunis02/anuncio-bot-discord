// events/interactionCreate.js
module.exports = {
  name: 'interactionCreate',
  async execute(interaction, client, config) {
    // Solo manejamos botones
    if (!interaction.isButton()) return;

    try {
      const canalModeracion = await client.channels.fetch(config.canalModeracionID);
      const usuario = interaction.user;

      let mensajeRegistro = '';

      if (interaction.customId === 'interesa') {
        mensajeRegistro = `✅ **${usuario.tag}** (${usuario.id}) hizo clic en **"Me interesa"** en el canal <#${interaction.channel.id}>.`;
      } else if (interaction.customId === 'masinfo') {
        mensajeRegistro = `📩 **${usuario.tag}** (${usuario.id}) pidió **"Más info"** en el canal <#${interaction.channel.id}>.`;
      } else {
        // Si es otro botón desconocido
        return;
      }

      // Enviar registro al canal de moderación
      await canalModeracion.send(mensajeRegistro);

      // Responder al usuario de forma efímera (solo él lo ve)
      await interaction.reply({
        content: '✅ Tu acción ha sido registrada correctamente.',
        ephemeral: true
      });

      console.log(`📋 ${usuario.tag} interactuó con ${interaction.customId}`);
    } catch (error) {
      console.error('❌ Error procesando interacción:', error);
      if (interaction.replied || interaction.deferred) return;
      await interaction.reply({
        content: '⚠️ Ocurrió un error al registrar tu acción.',
        ephemeral: true
      });
    }
  }
};
