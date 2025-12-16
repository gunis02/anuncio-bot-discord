module.exports = {
  name: 'ready',
  once: true,
  execute(client) {
    console.log(`✅ Bot conectado como ${client.user.tag}`);
    client.user.setActivity('enviando anuncios 📢', { type: 0 });
  }
};
