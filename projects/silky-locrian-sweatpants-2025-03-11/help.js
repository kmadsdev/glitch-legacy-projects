exports.run = async (client, message) => {
  const Discord = require("discord.js");

  const embed = new Discord.RichEmbed()
  .setColor('#04FAA5') // cor da barra
	.setTitle('Central de Ajuda') // Titulo
	.setURL('https://fireboy.ml/') // Link do titulo
	.setAuthor('Autor da mensagem', 'https://cdn.discordapp.com/attachments/819727156602994709/861643501127991316/fb_twitter.png', 'https://fireboy.ml') // Autor / Imagem do autor / Link do autor
	.setDescription('**Meus comandos são:** !empregos | !apostar | !roubar | !daily | !lucro | !mercadoria | !help | !trabalhar | !pay | !lucro | !give | !depositar | !armas | !clear |') // Descrição da mensagem
	.addField('Titulo', 'texto') // Titulo e texto simples
	.setTimestamp() // Hora
	.setFooter('dbr', 'https://cdn.discordapp.com/attachments/819727156602994709/861643501127991316/fb_twitter.png'); //Texto do rodapé e imagem

message.reply({embed});
}