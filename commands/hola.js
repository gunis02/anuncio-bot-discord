module.exports = {
  name: 'hola',
  description: 'Saluda al usuario',
  execute(message) {
    message.channel.send(`👋 ¡Hola, ${message.author.username}! 😄`);
  }
};
